import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, LogOut, Settings, ShieldCheck, Trash2, Trophy, Users } from 'lucide-react';
import { api } from '../../services/api';
import type { AppSettings, AuditLogItem, LeaderboardEntry, SubjectItem, UserProfile } from '../../types/index';

interface AdminDashboardProps {
  user: UserProfile;
  leaderboard: LeaderboardEntry[];
  onOpenTeacherDashboard: () => void;
  onDeleteLeaderboardEntry: (userId: string) => Promise<void>;
  onClearLeaderboard: () => Promise<void>;
  onLogout: () => void;
  onBackHome: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  leaderboard,
  onOpenTeacherDashboard,
  onDeleteLeaderboardEntry,
  onClearLeaderboard,
  onLogout,
  onBackHome,
}) => {
  const [tab, setTab] = useState<'users' | 'leaderboard' | 'subjects' | 'settings' | 'logs'>('users');
  const [users, setUsers] = useState<Array<UserProfile & { isActive: boolean; isOwner?: boolean }>>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);
  const [confirmDeleteScoreId, setConfirmDeleteScoreId] = useState<string | null>(null);
  const [confirmClearScores, setConfirmClearScores] = useState(false);

  // New Subject Form
  const [subCode, setSubCode] = useState('');
  const [subName, setSubName] = useState('');
  const [subDesc, setSubDesc] = useState('');

  // New User Form
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newRole, setNewRole] = useState<'teacher' | 'student'>('teacher');

  const loadOverview = async () => {
    try {
      const res = await api.getAdminOverview();
      setUsers(res.users);
      setSubjects(res.subjects);
      setSettings(res.settings);
      setLogs(res.auditLogs);
    } catch (err) {
      setNotice({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal memuat data admin.',
      });
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.adminCreateUser({
        email: newEmail,
        fullName: newName,
        password: newPass,
        role: newRole,
      });
      setNewEmail('');
      setNewName('');
      setNewPass('');
      setNotice({ type: 'ok', msg: 'Akun baru berhasil dibuat.' });
      await loadOverview();
    } catch (err) {
      setNotice({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal membuat akun.',
      });
    }
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.adminCreateSubject({
        code: subCode,
        name: subName,
        description: subDesc,
        colorHex: '#0D9488',
      });
      setSubCode('');
      setSubName('');
      setSubDesc('');
      setNotice({ type: 'ok', msg: 'Mata pelajaran baru ditambahkan.' });
      await loadOverview();
    } catch (err) {
      setNotice({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal menambah mata pelajaran.',
      });
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      await api.adminUpdateSettings(settings);
      setNotice({ type: 'ok', msg: 'Pengaturan sistem berhasil disimpan.' });
      await loadOverview();
    } catch (err) {
      setNotice({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal menyimpan pengaturan sistem.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#0F172A]">
      <header className="border-b border-[#0F1D33] bg-[#172A46] text-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/60 bg-white/10">
              <ShieldCheck className="h-6 w-6 text-[#FCD34D]" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white">
                Pusat Kendali Super Admin
              </h1>
              <p className="text-xs font-medium text-[#FCD34D]">{user.fullName}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenTeacherDashboard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F59E0B]/60 bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0F1D33] hover:bg-[#FBBF24] transition-colors"
            >
              <GraduationCap className="h-3.5 w-3.5" /> Dasbor Guru
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FCA5A5]/40 bg-[#C2410C] px-4 py-2 text-xs font-bold text-white hover:bg-[#9A3412] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-6 py-6 space-y-6">
        <nav className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 border border-[#D4DCE8] shadow-xs">
          {[
            { id: 'users', label: `Akun & Peran (${users.length})`, icon: Users },
            { id: 'leaderboard', label: `Papan Skor (${leaderboard.length})`, icon: Trophy },
            { id: 'subjects', label: `Mata Pelajaran (${subjects.length})`, icon: BookOpen },
            { id: 'settings', label: 'Pengaturan Aplikasi & AI', icon: Settings },
            { id: 'logs', label: `Log Audit (${logs.length})`, icon: ShieldCheck },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                tab === item.id ? 'bg-[#172A46] text-white shadow-xs' : 'text-[#172A46] hover:bg-[#EEF2F7]'
              }`}
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          ))}
        </nav>

        {notice && (
          <div
            role={notice.type === 'err' ? 'alert' : 'status'}
            className={`rounded-xl border px-4 py-2.5 text-sm font-medium ${
              notice.type === 'err'
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
                : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
            }`}
          >
            {notice.msg}
          </div>
        )}

        {tab === 'users' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateUser}
              className="lg:col-span-4 rounded-2xl border border-[#D4DCE8] bg-white p-5 space-y-3 h-fit shadow-xs"
            >
              <h2 className="text-base font-bold text-[#172A46]">Tambah Akun Baru</h2>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nama Lengkap *"
                required
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Email *"
                required
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Kata Sandi *"
                required
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as 'teacher' | 'student')}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              >
                <option value="teacher">Guru</option>
                <option value="student">Siswa</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#172A46] py-2.5 text-sm font-bold text-white hover:bg-[#0F1D33] transition-colors"
              >
                Simpan Akun
              </button>
            </form>

            <div className="lg:col-span-8 rounded-2xl border border-[#D4DCE8] bg-white p-5 overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D4DCE8] text-[#475569]">
                    <th className="py-2 pr-3">Nama</th>
                    <th className="py-2 pr-3">Email</th>
                    <th className="py-2 pr-3">Peran</th>
                    <th className="py-2 pr-3 text-right">Status</th>
                    <th className="py-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {users.map((u) => {
                    const isOwner = Boolean(u.isOwner);
                    return (
                      <tr key={u.id}>
                        <td className="py-2.5 pr-3 font-semibold text-[#172A46]">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span>{u.fullName}</span>
                            {isOwner && (
                              <span className="rounded-md border border-[#F59E0B]/50 bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#92400E]">
                                Pemilik
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 pr-3 text-[#475569]">{u.email}</td>
                        <td className="py-2.5 pr-3 font-mono text-[#334155]">{u.role}</td>
                        <td className="py-2.5 pr-3 text-right">
                          {isOwner ? (
                            <span className="inline-block rounded-lg bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857]">
                              Aktif
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await api.adminUpdateUser(u.id, {
                                    role: u.role,
                                    isActive: !u.isActive,
                                  });
                                  await loadOverview();
                                } catch (err) {
                                  setNotice({
                                    type: 'err',
                                    msg: err instanceof Error ? err.message : 'Gagal mengubah status akun.',
                                  });
                                }
                              }}
                              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                                u.isActive ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#EEF2F7] text-[#475569]'
                              }`}
                            >
                              {u.isActive ? 'Aktif' : 'Nonaktif'}
                            </button>
                          )}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          {isOwner ? (
                            <span className="text-[11px] text-[#94A3B8]">Dilindungi</span>
                          ) : confirmDeleteUserId === u.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    await api.adminDeleteUser(u.id);
                                    setConfirmDeleteUserId(null);
                                    setNotice({ type: 'ok', msg: `Akun ${u.fullName} berhasil dihapus.` });
                                    await loadOverview();
                                  } catch (err) {
                                    setNotice({
                                      type: 'err',
                                      msg: err instanceof Error ? err.message : 'Gagal menghapus akun.',
                                    });
                                  }
                                }}
                                className="rounded-lg bg-[#B91C1C] px-2 py-1 text-[11px] font-bold text-white hover:bg-[#991B1B]"
                              >
                                Ya
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteUserId(null)}
                                className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-bold text-[#475569] hover:bg-[#EEF2F7]"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteUserId(u.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1 text-[11px] font-bold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
                            >
                              <Trash2 className="h-3 w-3" /> Hapus
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'leaderboard' && (
          <div className="rounded-2xl border border-[#D4DCE8] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#172A46]">Kelola Papan Skor ({leaderboard.length})</h2>
                <p className="text-xs text-[#475569]">Hapus entri skor siswa tertentu atau kosongkan seluruh papan skor.</p>
              </div>
              {leaderboard.length > 0 && (
                confirmClearScores ? (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5">
                    <span className="text-xs font-semibold text-[#991B1B]">Hapus semua skor?</span>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await onClearLeaderboard();
                          setConfirmClearScores(false);
                          setNotice({ type: 'ok', msg: 'Seluruh data papan skor berhasil dihapus.' });
                        } catch (err) {
                          setNotice({
                            type: 'err',
                            msg: err instanceof Error ? err.message : 'Gagal menghapus seluruh papan skor.',
                          });
                        }
                      }}
                      className="rounded-lg bg-[#B91C1C] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#991B1B]"
                    >
                      Ya
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearScores(false)}
                      className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-bold text-[#475569] hover:bg-[#EEF2F7]"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearScores(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Hapus Semua Skor
                  </button>
                )
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D4DCE8] text-[#475569]">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 pr-3">Nama Siswa</th>
                    <th className="py-2 pr-3">Kelas</th>
                    <th className="py-2 pr-3 text-right">Game</th>
                    <th className="py-2 pr-3 text-right">Akurasi</th>
                    <th className="py-2 pr-3 text-right">Total Poin</th>
                    <th className="py-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {leaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-sm text-[#64748B]">
                        Belum ada data skor yang tersimpan di papan skor.
                      </td>
                    </tr>
                  ) : (
                    leaderboard.map((entry, idx) => (
                      <tr key={entry.userId}>
                        <td className="py-2.5 pr-3 font-mono font-bold text-[#475569]">{entry.rank || idx + 1}</td>
                        <td className="py-2.5 pr-3 font-semibold text-[#172A46]">{entry.displayName}</td>
                        <td className="py-2.5 pr-3 text-[#475569]">{entry.className || '-'}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">{entry.gamesPlayed}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">{entry.accuracy}%</td>
                        <td className="py-2.5 pr-3 text-right font-mono font-bold tabular-nums text-[#C2410C]">
                          {entry.totalPoints}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          {confirmDeleteScoreId === entry.userId ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    await onDeleteLeaderboardEntry(entry.userId);
                                    setConfirmDeleteScoreId(null);
                                    setNotice({
                                      type: 'ok',
                                      msg: `Skor ${entry.displayName} berhasil dihapus.`,
                                    });
                                  } catch (err) {
                                    setNotice({
                                      type: 'err',
                                      msg: err instanceof Error ? err.message : 'Gagal menghapus skor.',
                                    });
                                  }
                                }}
                                className="rounded-lg bg-[#B91C1C] px-2 py-1 text-[11px] font-bold text-white hover:bg-[#991B1B]"
                              >
                                Ya
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteScoreId(null)}
                                className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-bold text-[#475569] hover:bg-[#EEF2F7]"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteScoreId(entry.userId)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1 text-[11px] font-bold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
                            >
                              <Trash2 className="h-3 w-3" /> Hapus
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'subjects' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateSubject}
              className="lg:col-span-4 rounded-2xl border border-[#D4DCE8] bg-white p-5 space-y-3 h-fit shadow-xs"
            >
              <h2 className="text-base font-bold text-[#172A46]">Tambah Mata Pelajaran</h2>
              <input
                type="text"
                value={subCode}
                onChange={(e) => setSubCode(e.target.value.toUpperCase())}
                placeholder="Kode (mis. BDAERAH)"
                required
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm uppercase focus:border-[#172A46] focus:outline-none"
              />
              <input
                type="text"
                value={subName}
                onChange={(e) => setSubName(e.target.value)}
                placeholder="Nama Mata Pelajaran"
                required
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
              <textarea
                rows={2}
                value={subDesc}
                onChange={(e) => setSubDesc(e.target.value)}
                placeholder="Deskripsi materi pembelajaran"
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#172A46] py-2.5 text-sm font-bold text-white hover:bg-[#0F1D33] transition-colors"
              >
                Tambah Mata Pelajaran
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {subjects.map((s) => (
                <div key={s.id} className="rounded-2xl border border-[#D4DCE8] bg-white p-4 shadow-xs">
                  <div className="text-xs font-mono font-bold text-[#C2410C]">{s.code}</div>
                  <div className="mt-1 text-base font-bold text-[#172A46]">{s.name}</div>
                  <div className="mt-1 text-xs text-[#475569]">{s.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && settings && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-xl rounded-2xl border border-[#D4DCE8] bg-white p-6 space-y-4 shadow-xs"
          >
            <h2 className="text-base font-bold text-[#172A46]">Pengaturan Sistem & AI</h2>
            <div>
              <label className="block text-xs font-semibold text-[#172A46] mb-1">Nama Aplikasi</label>
              <input
                type="text"
                value={settings.appName}
                onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#172A46] mb-1">Batas Salah Default</label>
                <input
                  type="number"
                  value={settings.defaultAllowedAttempts}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultAllowedAttempts: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172A46] mb-1">Waktu Default (detik)</label>
                <input
                  type="number"
                  value={settings.defaultTimeLimitSeconds}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultTimeLimitSeconds: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm focus:border-[#172A46] focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2 text-sm text-[#334155]">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.aiEnabled}
                  onChange={(e) => setSettings({ ...settings, aiEnabled: e.target.checked })}
                />
                Aktifkan Generator Soal AI untuk Guru
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.allowPublicRegistration}
                  onChange={(e) =>
                    setSettings({ ...settings, allowPublicRegistration: e.target.checked })
                  }
                />
                Izinkan Pendaftaran Akun Publik
              </label>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#172A46] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F1D33] transition-colors"
            >
              Simpan Pengaturan
            </button>
          </form>
        )}

        {tab === 'logs' && (
          <div className="rounded-2xl border border-[#D4DCE8] bg-white p-5 overflow-x-auto shadow-xs">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#D4DCE8] text-[#475569]">
                  <th className="py-2 pr-3">Waktu</th>
                  <th className="py-2 pr-3">Aktor</th>
                  <th className="py-2 pr-3">Aksi</th>
                  <th className="py-2">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {logs.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2.5 pr-3 font-mono text-[#64748B] whitespace-nowrap">
                      {l.createdAt}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-[#172A46]">
                      {l.actorName} ({l.actorRole})
                    </td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-[#C2410C]">{l.action}</td>
                    <td className="py-2.5 text-[#334155]">{l.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};
