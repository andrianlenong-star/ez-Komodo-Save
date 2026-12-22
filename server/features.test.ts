import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test, { after, before } from 'node:test';
import type { GameMode } from '../src/types/index.js';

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
  // Ensure fresh isolated test database on each run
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

test('Full 16-feature end-to-end verification against Vercel Express handler', async () => {
  const suffix = Date.now().toString().slice(-6);

  // 1. Homepage public catalog
  const catalog = await requestJson<{
    subjects: Array<{ id: string; name: string }>;
    games: Array<{ id: string; title: string; environment: string }>;
    leaderboard: Array<{ userId: string; displayName: string; totalPoints: number }>;
    stats: { totalQuestions: number; totalGames: number; totalStudents: number };
  }>('/api/public/catalog');
  assert.equal(catalog.status, 200);
  assert.ok(catalog.data.subjects.length >= 6);
  assert.ok(catalog.data.games.length >= 1);
  assert.ok(catalog.data.stats.totalQuestions > 0);

  // 2. Student registration (+ duplicate prevention)
  const studentName = `Alya Uji ${suffix}`;
  const studentSchool = `SDN Nusantara ${suffix}`;
  const regStudent = await requestJson<{ token: string; user: { id: string; fullName: string; role: string } }>(
    '/api/auth/student-register',
    {
      method: 'POST',
      body: JSON.stringify({
        fullName: studentName,
        gradeLevel: 4,
        schoolName: studentSchool,
      }),
    },
  );
  assert.equal(regStudent.status, 201);
  assert.equal(regStudent.data.user.role, 'student');

  const dupStudent = await requestJson<{ error: string }>('/api/auth/student-register', {
    method: 'POST',
    body: JSON.stringify({
      fullName: `  ${studentName.toLowerCase()}  `,
      gradeLevel: 4,
      schoolName: `sdn   nusantara ${suffix}`,
    }),
  });
  assert.equal(dupStudent.status, 409);

  // 3. Student login (+ /api/auth/me + unknown student 404 message)
  const loginStudent = await requestJson<{ token: string; user: { id: string; fullName: string } }>(
    '/api/auth/student-login',
    {
      method: 'POST',
      body: JSON.stringify({
        fullName: studentName,
        gradeLevel: 4,
        schoolName: studentSchool,
      }),
    },
  );
  assert.equal(loginStudent.status, 200);
  const studentToken = loginStudent.data.token;
  assert.ok(studentToken);

  const meRes = await requestJson<{ user: { id: string } }>('/api/auth/me', { token: studentToken });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.data.user.id, regStudent.data.user.id);

  const missingStudent = await requestJson<{ error: string }>('/api/auth/student-login', {
    method: 'POST',
    body: JSON.stringify({
      fullName: 'Siswa Tidak Ada Sama Sekali',
      gradeLevel: 3,
      schoolName: 'SD Tidak Ada',
    }),
  });
  assert.equal(missingStudent.status, 404);
  assert.match(missingStudent.data.error, /Data siswa tidak ditemukan/);

  // 4. Teacher login
  const loginTeacher = await requestJson<{ token: string; user: { id: string; role: string } }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ email: 'guru@eduzone.id', password: 'GuruKomodo2026!' }),
    },
  );
  assert.equal(loginTeacher.status, 200);
  assert.equal(loginTeacher.data.user.role, 'teacher');
  const teacherToken = loginTeacher.data.token;

  // 5. Owner-only Admin setup, login, revocation of legacy admin, and dual Teacher+Admin access
  const legacyAdminLogin = await requestJson<{ error: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'admin@eduzone.id', password: 'AdminKomodo2026!' }),
  });
  assert.equal(legacyAdminLogin.status, 401);

  const teacherDeniedAdmin = await requestJson<{ error: string }>('/api/admin/overview', {
    token: teacherToken,
  });
  assert.equal(teacherDeniedAdmin.status, 403);

  const ownerStatusBefore = await requestJson<{ needsSetup: boolean }>('/api/auth/owner-status');
  assert.equal(ownerStatusBefore.status, 200);
  assert.equal(ownerStatusBefore.data.needsSetup, true);

  const nonOwnerClaim = await requestJson<{ error: string }>('/api/auth/owner-setup', {
    method: 'POST',
    body: JSON.stringify({ email: 'penyusup@example.com', password: 'PasswordKuat123!' }),
  });
  assert.equal(nonOwnerClaim.status, 403);

  const ownerEmail = (process.env.OWNER_ADMIN_EMAIL || 'andrian.lenong@gmail.com').trim().toLowerCase();
  const ownerPass = `OwnerTestPass!${suffix}`;
  const ownerSetup = await requestJson<{ token: string; user: { id: string; role: string; email: string } }>(
    '/api/auth/owner-setup',
    {
      method: 'POST',
      body: JSON.stringify({ email: ownerEmail, password: ownerPass }),
    },
  );
  assert.equal(ownerSetup.status, 200);
  assert.equal(ownerSetup.data.user.role, 'super_admin');
  assert.equal(ownerSetup.data.user.email, ownerEmail);

  const secondClaim = await requestJson<{ error: string }>('/api/auth/owner-setup', {
    method: 'POST',
    body: JSON.stringify({ email: ownerEmail, password: 'OtherPassword123!' }),
  });
  assert.equal(secondClaim.status, 409);

  const ownerLogin = await requestJson<{ token: string; user: { id: string; role: string } }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ email: ownerEmail, password: ownerPass }),
    },
  );
  assert.equal(ownerLogin.status, 200);
  assert.equal(ownerLogin.data.user.role, 'super_admin');
  const ownerToken = ownerLogin.data.token;

  const adminOverview = await requestJson<{
    users: Array<{ id: string; email: string; isOwner?: boolean }>;
    subjects: unknown[];
  }>('/api/admin/overview', {
    token: ownerToken,
  });
  assert.equal(adminOverview.status, 200);
  assert.ok(adminOverview.data.users.length > 0);
  const ownerRow = adminOverview.data.users.find((u) => u.email === ownerEmail);
  assert.ok(ownerRow?.isOwner, 'Owner row must be marked isOwner');

  // Owner also has full Teacher access
  const ownerClasses = await requestJson<{ classes: unknown[] }>('/api/classes', {
    token: ownerToken,
  });
  assert.equal(ownerClasses.status, 200);

  // Non-owner super_admin promotion is forbidden; owner deletion is forbidden
  const badPromote = await requestJson<{ error: string }>('/api/admin/users', {
    method: 'POST',
    token: ownerToken,
    body: JSON.stringify({
      email: `fakeadmin${suffix}@eduzone.id`,
      fullName: 'Fake Admin',
      password: 'Password123!',
      role: 'super_admin',
    }),
  });
  assert.equal(badPromote.status, 403);

  const badDeleteOwner = await requestJson<{ error: string }>(`/api/admin/users/${ownerRow.id}`, {
    method: 'DELETE',
    token: ownerToken,
  });
  assert.equal(badDeleteOwner.status, 400);

  // 6. Student dashboard (before & after playing)
  const stuDashBefore = await requestJson<{ history: unknown[]; achievements: unknown[]; availableGames: unknown[] }>(
    '/api/student/dashboard',
    { token: studentToken },
  );
  assert.equal(stuDashBefore.status, 200);
  assert.ok(stuDashBefore.data.achievements.length >= 6);
  assert.ok(stuDashBefore.data.availableGames.length >= 1);

  // 7. Teacher dashboard endpoints
  const [classesRes, studentsRes, reportsRes, assignmentsRes] = await Promise.all([
    requestJson<{ classes: unknown[] }>('/api/classes', { token: teacherToken }),
    requestJson<{ students: unknown[] }>('/api/teacher/students', { token: teacherToken }),
    requestJson<{ overview: { totalQuestions: number } }>('/api/reports/teacher', { token: teacherToken }),
    requestJson<{ assignments: unknown[] }>('/api/assignments', { token: teacherToken }),
  ]);
  assert.equal(classesRes.status, 200);
  assert.equal(studentsRes.status, 200);
  assert.equal(reportsRes.status, 200);
  assert.equal(assignmentsRes.status, 200);

  // 8. Question bank
  const qBank = await requestJson<{ questions: Array<{ id: string; subjectId: string; hiddenAnswer: string }> }>(
    '/api/questions?gradeLevel=4',
    { token: teacherToken },
  );
  assert.equal(qBank.status, 200);
  assert.ok(qBank.data.questions.length > 0);

  // 9. Question creation, edit, and delete
  const createdQ = await requestJson<{ question: { id: string; hiddenAnswer: string } }>(
    '/api/questions',
    {
      method: 'POST',
      token: teacherToken,
      body: JSON.stringify({
        title: `Uji Soal ${suffix}`,
        hiddenAnswer: 'KOMODO',
        category: 'Fauna',
        subjectId: 'sub-ipas',
        gradeLevel: 4,
        difficulty: 'mudah',
        clue: 'Kadal purba raksasa dari Indonesia timur.',
        explanation: 'Komodo hidup di Taman Nasional Komodo, NTT.',
        gameMode: 'classic',
        status: 'published',
      }),
    },
  );
  assert.equal(createdQ.status, 201);
  const newQuestionId = createdQ.data.question.id;

  const updatedQ = await requestJson<{ ok: boolean }>(`/api/questions/${newQuestionId}`, {
    method: 'PATCH',
    token: teacherToken,
    body: JSON.stringify({ clue: 'Kadal purba raksasa asli NTT.' }),
  });
  assert.equal(updatedQ.status, 200);

  const deletedQ = await requestJson<{ ok: boolean }>(`/api/questions/${newQuestionId}`, {
    method: 'DELETE',
    token: teacherToken,
  });
  assert.equal(deletedQ.status, 200);

  // 10. Bulk question import
  const bulkQ = await requestJson<{ ok: boolean; inserted: number }>('/api/questions/bulk', {
    method: 'POST',
    token: teacherToken,
    body: JSON.stringify({
      subjectId: 'sub-ipas',
      questions: [
        {
          title: `Impor Uji ${suffix}`,
          hiddenAnswer: 'FLORES',
          clue: 'Pulau di NTT dekat habitat Komodo.',
          explanation: 'Flores terletak di Provinsi Nusa Tenggara Timur.',
          category: 'Geografi',
          gradeLevel: 5,
          difficulty: 'sedang',
        },
      ],
    }),
  });
  assert.equal(bulkQ.status, 201);
  assert.equal(bulkQ.data.inserted, 1);

  // 11. All 10 game modes
  const allModes: GameMode[] = [
    'classic',
    'phrase',
    'picture',
    'definition',
    'synonym',
    'antonym',
    'sentence',
    'english_vocab',
    'team_battle',
    'daily_challenge',
  ];
  for (const mode of allModes) {
    const modeRes = await requestJson<{ questions: Array<{ id: string }> }>(`/api/play/quick-mode/${mode}`);
    assert.equal(modeRes.status, 200, `Mode ${mode} should return 200`);
    assert.ok(modeRes.data.questions.length > 0, `Mode ${mode} should have questions`);
  }

  // 12. Live classroom session create & lookup (+ invalid PIN 404)
  const gameIdToUse = catalog.data.games[0].id;
  const liveCreate = await requestJson<{ state: { pin: string; gameId: string } }>('/api/live/create', {
    method: 'POST',
    token: teacherToken,
    body: JSON.stringify({ gameId: gameIdToUse }),
  });
  assert.equal(liveCreate.status, 201);
  assert.match(liveCreate.data.state.pin, /^\d{6}$/);

  const liveLookup = await requestJson<{ state: { pin: string } }>(`/api/live/${liveCreate.data.state.pin}`);
  assert.equal(liveLookup.status, 200);
  assert.equal(liveLookup.data.state.pin, liveCreate.data.state.pin);

  const liveMissing = await requestJson<{ error: string }>('/api/live/000000');
  assert.equal(liveMissing.status, 404);

  // 13. Score submission (authenticated student)
  const sampleQ = qBank.data.questions[0];
  const sampleLetters = Array.from(
    new Set(sampleQ.hiddenAnswer.toUpperCase().replace(/[^A-Z]/g, '').split('')),
  );
  const submitRes = await requestJson<{
    verifiedScore: number;
    accuracy: number;
    questionsCorrect: number;
    questionsTotal: number;
  }>('/api/play/submit-run', {
    method: 'POST',
    token: studentToken,
    body: JSON.stringify({
      gameId: gameIdToUse,
      subjectId: sampleQ.subjectId,
      outcomes: [
        {
          questionId: sampleQ.id,
          solved: true,
          correctLetters: sampleLetters,
          wrongLetters: [],
          timeRemaining: 45,
          hintsUsed: 0,
        },
      ],
    }),
  });
  assert.equal(submitRes.status, 200);
  assert.ok(submitRes.data.verifiedScore > 0);
  assert.equal(submitRes.data.questionsCorrect, 1);

  // 14. Leaderboard reflects verified score
  const catalogAfter = await requestJson<{
    leaderboard: Array<{ userId: string; totalPoints: number }>;
  }>('/api/public/catalog');
  assert.equal(catalogAfter.status, 200);
  const myLeaderboardEntry = catalogAfter.data.leaderboard.find(
    (entry) => entry.userId === regStudent.data.user.id,
  );
  assert.ok(myLeaderboardEntry, 'Newly scored student should appear on leaderboard');
  assert.ok(myLeaderboardEntry.totalPoints >= submitRes.data.verifiedScore);

  // 15. Game history appears on Student Dashboard
  const stuDashAfter = await requestJson<{
    history: Array<{ score: number; questions_correct: number }>;
  }>('/api/student/dashboard', { token: studentToken });
  assert.equal(stuDashAfter.status, 200);
  assert.ok(stuDashAfter.data.history.length >= 1);
  assert.equal(stuDashAfter.data.history[0].score, submitRes.data.verifiedScore);

  // 16. 3D game map/environment saving & persistence
  const created3dGame = await requestJson<{
    game: { id: string; environment: string; title: string };
  }>('/api/games', {
    method: 'POST',
    token: teacherToken,
    body: JSON.stringify({
      title: `Peta 3D Uji ${suffix}`,
      description: 'Pengujian penyimpanan lingkungan 3D',
      subjectId: 'sub-ipas',
      gradeLevel: 5,
      gameMode: 'classic',
      environment: 'space_exploration',
      difficulty: 'sedang',
      status: 'published',
      questionIds: [sampleQ.id],
    }),
  });
  assert.equal(created3dGame.status, 201);
  assert.equal(created3dGame.data.game.environment, 'space_exploration');

  const fetched3dGame = await requestJson<{ game: { environment: string } }>(
    `/api/play/games/${created3dGame.data.game.id}`,
  );
  assert.equal(fetched3dGame.status, 200);
  assert.equal(fetched3dGame.data.game.environment, 'space_exploration');

  const updated3dGame = await requestJson<{ ok: boolean }>(
    `/api/games/${created3dGame.data.game.id}`,
    {
      method: 'PATCH',
      token: teacherToken,
      body: JSON.stringify({ environment: 'underwater_world' }),
    },
  );
  assert.equal(updated3dGame.status, 200);

  const fetchedAfterUpdate = await requestJson<{ game: { environment: string } }>(
    `/api/play/games/${created3dGame.data.game.id}`,
  );
  assert.equal(fetchedAfterUpdate.status, 200);
  assert.equal(fetchedAfterUpdate.data.game.environment, 'underwater_world');

  // Clean up test game
  const delGame = await requestJson<{ ok: boolean }>(`/api/games/${created3dGame.data.game.id}`, {
    method: 'DELETE',
    token: teacherToken,
  });
  assert.equal(delGame.status, 200);

  // 17. Delete leaderboard entries (owner-only), student account, and teacher account
  const teacherDeniedLbDel = await requestJson<{ error: string }>(
    `/api/leaderboard/${regStudent.data.user.id}`,
    { method: 'DELETE', token: teacherToken },
  );
  assert.equal(teacherDeniedLbDel.status, 403);

  const delScoreRes = await requestJson<{ ok: boolean }>(
    `/api/leaderboard/${regStudent.data.user.id}`,
    { method: 'DELETE', token: ownerToken },
  );
  assert.equal(delScoreRes.status, 200);

  const catalogAfterSingleDel = await requestJson<{
    leaderboard: Array<{ userId: string }>;
  }>('/api/public/catalog');
  assert.equal(
    catalogAfterSingleDel.data.leaderboard.some((e) => e.userId === regStudent.data.user.id),
    false,
  );

  // Delete student account as teacher
  const delStudentRes = await requestJson<{ ok: boolean }>(
    `/api/teacher/students/${regStudent.data.user.id}`,
    { method: 'DELETE', token: teacherToken },
  );
  assert.equal(delStudentRes.status, 200);

  // Clear entire leaderboard as owner
  const clearLbRes = await requestJson<{ ok: boolean }>('/api/leaderboard', {
    method: 'DELETE',
    token: ownerToken,
  });
  assert.equal(clearLbRes.status, 200);
  const catalogEmptyLb = await requestJson<{ leaderboard: unknown[] }>('/api/public/catalog');
  assert.equal(catalogEmptyLb.data.leaderboard.length, 0);

  // Create and delete a temporary teacher account as owner
  const tempTeacherEmail = `gurutemp${suffix}@eduzone.id`;
  const createTempTeacher = await requestJson<{ ok: boolean }>('/api/admin/users', {
    method: 'POST',
    token: ownerToken,
    body: JSON.stringify({
      email: tempTeacherEmail,
      fullName: `Guru Sementara ${suffix}`,
      password: 'Password123!',
      role: 'teacher',
    }),
  });
  assert.equal(createTempTeacher.status, 201);
  const ov2 = await requestJson<{ users: Array<{ id: string; email: string }> }>(
    '/api/admin/overview',
    { token: ownerToken },
  );
  const tempTeacher = ov2.data.users.find((u) => u.email === tempTeacherEmail);
  assert.ok(tempTeacher);
  const delTempTeacher = await requestJson<{ ok: boolean }>(`/api/admin/users/${tempTeacher.id}`, {
    method: 'DELETE',
    token: ownerToken,
  });
  assert.equal(delTempTeacher.status, 200);
});

test('ensureOwnerAdminAccount updates existing usr-owner cleanly when OWNER_ADMIN_EMAIL changes', async () => {
  const { ensureOwnerAdminAccount, db, OWNER_UNCLAIMED_HASH } = await import('./db.js');
  const prevOwner = process.env.OWNER_ADMIN_EMAIL;
  const prevPass = process.env.ADMIN_DEFAULT_PASSCODE;
  try {
    process.env.OWNER_ADMIN_EMAIL = 'new-owner@example.com';
    delete process.env.ADMIN_DEFAULT_PASSCODE;
    assert.doesNotThrow(() => ensureOwnerAdminAccount());
    const row = db
      .prepare('SELECT id, email, role, is_active, password_hash FROM profiles WHERE id = ?')
      .get('usr-owner') as { id: string; email: string; role: string; is_active: number; password_hash: string };
    assert.equal(row.email, 'new-owner@example.com');
    assert.equal(row.role, 'super_admin');
    assert.equal(row.is_active, 1);
    assert.equal(row.password_hash, OWNER_UNCLAIMED_HASH);
  } finally {
    if (prevOwner === undefined) delete process.env.OWNER_ADMIN_EMAIL;
    else process.env.OWNER_ADMIN_EMAIL = prevOwner;
    if (prevPass === undefined) delete process.env.ADMIN_DEFAULT_PASSCODE;
    else process.env.ADMIN_DEFAULT_PASSCODE = prevPass;
    ensureOwnerAdminAccount();
  }
});
