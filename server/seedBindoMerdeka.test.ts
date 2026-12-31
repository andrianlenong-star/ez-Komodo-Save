import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test, { after, before } from 'node:test';
import {
  BINDO_MERDEKA_BANKS,
  BINDO_MERDEKA_QUESTIONS,
  BINDO_MERDEKA_TOPICS,
} from './seedBindoMerdeka.js';

let server: http.Server;
let baseUrl = '';
const tmpDbPath = path.join(os.tmpdir(), 'eduzone-data', 'eduzone.db');

async function requestJson<T>(
  reqPath: string,
  options: RequestInit & { token?: string } = {},
): Promise<{ status: number; data: T }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }
  const res = await fetch(`${baseUrl}${reqPath}`, {
    ...options,
    headers,
  });
  const data = (await res.json()) as T;
  return { status: res.status, data };
}

before(async () => {
  process.env.VERCEL = '1';
  for (const suffix of ['', '-wal', '-shm']) {
    try {
      fs.unlinkSync(`${tmpDbPath}${suffix}`);
    } catch {
      // ignore missing file
    }
  }
  const { default: vercelHandler } = await import('../api/index.js');
  server = http.createServer(vercelHandler);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') {
        baseUrl = `http://127.0.0.1:${addr.port}`;
      }
      resolve();
    });
  });
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

test('Bahasa Indonesia Kurikulum Merdeka dataset has 6 banks, 48 chapters, and 144 valid questions', () => {
  assert.equal(BINDO_MERDEKA_BANKS.length, 6);
  assert.equal(BINDO_MERDEKA_TOPICS.length, 48);
  assert.equal(BINDO_MERDEKA_QUESTIONS.length, 144);

  const uniqueIds = new Set<string>();
  const answerPattern = /^[A-Z]+(?: [A-Z]+)*$/;

  for (let grade = 1; grade <= 6; grade++) {
    const bank = BINDO_MERDEKA_BANKS.find((b) => b.id === `bank-bi-k${grade}`);
    assert.ok(bank, `Missing bank-bi-k${grade}`);

    for (let bab = 1; bab <= 8; bab++) {
      const topic = BINDO_MERDEKA_TOPICS.find(
        (t) => t.gradeLevel === grade && t.name.startsWith(`BAB ${bab}: `),
      );
      assert.ok(topic, `Missing topic for grade ${grade} BAB ${bab}`);

      const chapterQuestions = BINDO_MERDEKA_QUESTIONS.filter(
        (q) => q.bankId === `bank-bi-k${grade}` && q.category.startsWith(`BAB ${bab}: `),
      );
      assert.equal(
        chapterQuestions.length,
        3,
        `Expected 3 questions for grade ${grade} BAB ${bab}`,
      );
    }
  }

  for (const q of BINDO_MERDEKA_QUESTIONS) {
    assert.ok(!uniqueIds.has(q.id), `Duplicate question id: ${q.id}`);
    uniqueIds.add(q.id);
    assert.equal(q.subjectId, 'sub-bindo');
    assert.match(q.hiddenAnswer, answerPattern, `Invalid answer format: ${q.hiddenAnswer}`);
    assert.match(q.category, /^BAB [1-8]: .+/, `Invalid category: ${q.category}`);
    assert.ok(q.clue.trim().length >= 10, `Clue too short for ${q.id}`);
    assert.ok(q.explanation.trim().length >= 10, `Explanation too short for ${q.id}`);
    assert.ok(q.learningObjective.trim().length >= 10, `Objective too short for ${q.id}`);
  }

  const kuitansiQ = BINDO_MERDEKA_QUESTIONS.find((q) => q.id === 'q-bi-k6-b6-3');
  assert.equal(kuitansiQ?.hiddenAnswer, 'KUITANSI');
});

test('ensureBindoMerdekaQuestionBanks is idempotent and API serves banks & BAB filters', async () => {
  const { db, ensureBindoMerdekaQuestionBanks } = await import('./db.js');

  const beforeCount = (
    db.prepare("SELECT COUNT(*) as c FROM questions WHERE bank_id LIKE 'bank-bi-k%'").get() as {
      c: number;
    }
  ).c;
  assert.equal(beforeCount, 144);

  // Calling again must not duplicate rows
  ensureBindoMerdekaQuestionBanks();
  const afterCount = (
    db.prepare("SELECT COUNT(*) as c FROM questions WHERE bank_id LIKE 'bank-bi-k%'").get() as {
      c: number;
    }
  ).c;
  assert.equal(afterCount, 144);

  const login = await requestJson<{ token: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'guru@eduzone.id', password: 'GuruKomodo2026!' }),
  });
  assert.equal(login.status, 200);
  const token = login.data.token;

  const banksRes = await requestJson<{
    banks: Array<{ id: string; name: string; questionCount: number }>;
  }>('/api/question-banks', { token });
  assert.equal(banksRes.status, 200);

  for (let grade = 1; grade <= 6; grade++) {
    const bank = banksRes.data.banks.find((b) => b.id === `bank-bi-k${grade}`);
    assert.ok(bank, `API missing bank-bi-k${grade}`);
    assert.equal(bank.questionCount, 24);
  }

  const k1Bab1 = await requestJson<{
    questions: Array<{
      id: string;
      bankId: string;
      bankName: string;
      category: string;
      learningObjective: string;
    }>;
  }>('/api/questions?bankId=bank-bi-k1&chapter=BAB%201', { token });
  assert.equal(k1Bab1.status, 200);
  assert.equal(k1Bab1.data.questions.length, 3);
  assert.ok(k1Bab1.data.questions.every((q) => q.bankId === 'bank-bi-k1'));
  assert.ok(k1Bab1.data.questions.every((q) => q.category.startsWith('BAB 1:')));
  assert.ok(k1Bab1.data.questions.every((q) => q.bankName.includes('Kelas 1')));
  assert.ok(k1Bab1.data.questions.every((q) => q.learningObjective.length > 0));

  const k6Bab6 = await requestJson<{
    questions: Array<{ hiddenAnswer: string; category: string }>;
  }>('/api/questions?bankId=bank-bi-k6&chapter=BAB%206', { token });
  assert.equal(k6Bab6.status, 200);
  assert.equal(k6Bab6.data.questions.length, 3);
  assert.ok(k6Bab6.data.questions.some((q) => q.hiddenAnswer === 'KUITANSI'));
});
