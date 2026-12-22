import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  School,
  ShieldCheck,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { api, setAuthToken } from '../../services/api';
import type { StudentDisambiguationCandidate, UserProfile } from '../../types/index';
import { validateStudentAuthInput } from '../../utils/studentIdentity';

interface AuthModalProps {
  initialRoleTab?: 'teacher' | 'student' | 'super_admin';
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialRoleTab = 'student',
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [roleTab, setRoleTab] = useState<'teacher' | 'student' | 'super_admin'>(initialRoleTab);

  // Teacher & Admin credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Student (and teacher registration) fields
  const [fullName, setFullName] = useState('');
  const [gradeLevel, setGradeLevel] = useState<number>(5);
  const [schoolName, setSchoolName] = useState('');

  // Disambiguation state when multiple students match (Nama, Kelas, Asal Sekolah)
  const [candidates, setCandidates] = useState<StudentDisambiguationCandidate[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ownerNeedsSetup, setOwnerNeedsSetup] = useState(false);

  const isStudentMode = roleTab === 'student';
  const isOwnerSetupMode = roleTab === 'super_admin' && mode === 'login' && ownerNeedsSetup;

  useEffect(() => {
    let active = true;
    if (roleTab !== 'super_admin') return;
    api
      .getOwnerStatus()
      .then((res) => {
        if (active) setOwnerNeedsSetup(Boolean(res.needsSetup));
      })
      .catch(() => {
        if (active) setOwnerNeedsSetup(false);
      });
    return () => {
      active = false;
    };
  }, [roleTab]);

  const modalTitle = isStudentMode
    ? mode === 'login'
      ? 'Selamat Datang, Siswa!'
      : 'Daftar sebagai Siswa'
    : isOwnerSetupMode
      ? 'Aktivasi Akun Pemilik'
      : mode === 'login'
        ? 'Masuk ke EduZone'
        : 'Daftar Akun Baru';

  const modalSubtitle = isStudentMode
    ? mode === 'login'
      ? 'Cukup masukkan nama lengkap, kelas, dan asal sekolahmu.'
      : 'Ayo buat akun siswa tanpa email atau kata sandi!'
    : isOwnerSetupMode
      ? 'Atur kata sandi pertama untuk email pemilik aplikasi (sekali pakai).'
      : 'Akses Guru dan Pemilik Admin menggunakan email dan kata sandi.';

  const resetFeedback = () => {
    setError('');
    setCandidates([]);
  };

  const clearFormFields = () => {
    resetFeedback();
    if (isStudentMode) {
      setFullName('');
      setGradeLevel(5);
      setSchoolName('');
    } else {
      setEmail('');
      setPassword('');
      setFullName('');
    }
  };

  const fillDemo = (target: 'teacher' | 'student') => {
    setMode('login');
    setRoleTab(target);
    resetFeedback();
    if (target === 'student') {
      setFullName('Raka Pratama');
      setGradeLevel(5);
      setSchoolName('SD Negeri Harapan Bangsa');
    } else {
      setEmail('guru@eduzone.id');
      setPassword('GuruKomodo2026!');
    }
  };

  const submitStudentCandidate = async (candidateId: string) => {
    setError('');
    setLoading(true);
    try {
      const res = await api.studentLogin({
        fullName,
        gradeLevel,
        schoolName,
        selectedStudentId: candidateId,
      });
      if ('requiresDisambiguation' in res && res.requiresDisambiguation) {
        setCandidates(res.candidates);
        setError(res.error);
        return;
      }
      setAuthToken(res.token);
      onSuccess(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memilih akun siswa.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();

    if (isStudentMode) {
      const validation = validateStudentAuthInput({
        fullName,
        gradeLevel,
        schoolName,
      });
      if (!validation.valid || !validation.data) {
        setError(validation.error || 'Lengkapi nama lengkap, kelas, dan asal sekolah.');
        return;
      }

      setLoading(true);
      try {
        if (mode === 'register') {
          const res = await api.studentRegister({
            fullName: validation.data.fullName,
            gradeLevel: validation.data.gradeLevel,
            schoolName: validation.data.schoolName,
          });
          setAuthToken(res.token);
          onSuccess(res.user);
        } else {
          const res = await api.studentLogin({
            fullName: validation.data.fullName,
            gradeLevel: validation.data.gradeLevel,
            schoolName: validation.data.schoolName,
          });
          if ('requiresDisambiguation' in res && res.requiresDisambiguation) {
            setCandidates(res.candidates);
            setError(res.error);
            return;
          }
          setAuthToken(res.token);
          onSuccess(res.user);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memproses data siswa.');
      } finally {
        setLoading(false);
      }
      return;
    }

    // Owner first-run setup flow
    if (isOwnerSetupMode) {
      if (!email.trim() || !password) {
        setError('Masukkan email pemilik dan kata sandi baru (minimal 8 karakter).');
        return;
      }
      if (password.length < 8) {
        setError('Kata sandi pemilik minimal 8 karakter.');
        return;
      }
      setLoading(true);
      try {
        const res = await api.ownerSetup({
          email: email.trim(),
          password,
          fullName: fullName.trim() || undefined,
        });
        setOwnerNeedsSetup(false);
        setAuthToken(res.token);
        onSuccess(res.user);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal mengaktifkan akun pemilik.');
      } finally {
        setLoading(false);
      }
      return;
    }

    // Teacher & Owner Admin flow (Email + Password)
    if (!email.trim() || !password) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await api.login(email.trim(), password);
        setAuthToken(res.token);
        onSuccess(res.user);
      } else {
        if (!fullName.trim()) {
          setError('Nama lengkap wajib diisi.');
          setLoading(false);
          return;
        }
        const res = await api.register({
          email: email.trim(),
          password,
          fullName: fullName.trim(),
          role: 'teacher',
        });
        setAuthToken(res.token);
        onSuccess(res.user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses autentikasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D33]/75 p-4 backdrop-blur-xs">
      <div
        className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl border border-[#D4DCE8] bg-white p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_a67bda8c.png"
              alt="Komodo EduZone"
              className="h-12 w-12 shrink-0 rounded-xl object-cover border-2 border-[#F59E0B] bg-[#FEF3C7]"
            />
            <div>
              <h2 id="auth-modal-title" className="text-xl font-extrabold text-[#172A46] leading-tight">
                {modalTitle}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-[#475569] leading-snug">
                {modalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela masuk"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-[#EEF2F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-[#EEF2F7] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              resetFeedback();
            }}
            className={`rounded-lg py-2 text-xs font-bold transition-colors ${
              mode === 'login' ? 'bg-[#172A46] text-white shadow-xs' : 'text-[#475569]'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              if (roleTab === 'super_admin') setRoleTab('student');
              resetFeedback();
            }}
            className={`rounded-lg py-2 text-xs font-bold transition-colors ${
              mode === 'register' ? 'bg-[#172A46] text-white shadow-xs' : 'text-[#475569]'
            }`}
          >
            Daftar Baru
          </button>
        </div>

        {/* Role Selector */}
        <div className="mt-4">
          <span className="block text-xs font-bold text-[#172A46] mb-1.5">
            Pilih Peran
          </span>
          <div className={`grid gap-1.5 ${mode === 'login' ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <button
              type="button"
              onClick={() => {
                setRoleTab('student');
                resetFeedback();
              }}
              className={`rounded-lg border py-2 text-xs font-bold transition-colors ${
                roleTab === 'student'
                  ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#78350F]'
                  : 'border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC]'
              }`}
            >
              Siswa
            </button>
            <button
              type="button"
              onClick={() => {
                setRoleTab('teacher');
                resetFeedback();
              }}
              className={`rounded-lg border py-2 text-xs font-bold transition-colors ${
                roleTab === 'teacher'
                  ? 'border-[#172A46] bg-[#EEF2F7] text-[#172A46]'
                  : 'border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC]'
              }`}
            >
              Guru
            </button>
            {mode === 'login' && (
              <button
                type="button"
                onClick={() => {
                  setRoleTab('super_admin');
                  resetFeedback();
                }}
                className={`rounded-lg border py-2 text-xs font-bold transition-colors ${
                  roleTab === 'super_admin'
                    ? 'border-[#172A46] bg-[#EEF2F7] text-[#172A46]'
                    : 'border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                Admin
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
          {isStudentMode ? (
            <>
              <div>
                <label htmlFor="student-fullname" className="block text-sm font-bold text-[#172A46] mb-1.5">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-[#B45309]" />
                  <input
                    id="student-fullname"
                    name="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (candidates.length > 0) setCandidates([]);
                    }}
                    placeholder="Masukkan nama lengkap kamu."
                    autoComplete="name"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-medium text-[#0F172A] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="student-grade" className="block text-sm font-bold text-[#172A46] mb-1.5">
                  Kelas
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-3 h-4 w-4 text-[#B45309]" />
                  <select
                    id="student-grade"
                    name="gradeLevel"
                    value={gradeLevel}
                    onChange={(e) => {
                      setGradeLevel(Number(e.target.value));
                      if (candidates.length > 0) setCandidates([]);
                    }}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-semibold text-[#0F172A] focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                  >
                    {[1, 2, 3, 4, 5, 6].map((g) => (
                      <option key={g} value={g}>
                        Kelas {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="student-school" className="block text-sm font-bold text-[#172A46] mb-1.5">
                  Asal Sekolah
                </label>
                <div className="relative">
                  <School className="absolute left-3.5 top-3 h-4 w-4 text-[#B45309]" />
                  <input
                    id="student-school"
                    name="schoolName"
                    type="text"
                    value={schoolName}
                    onChange={(e) => {
                      setSchoolName(e.target.value);
                      if (candidates.length > 0) setCandidates([]);
                    }}
                    placeholder="Masukkan nama sekolah kamu."
                    autoComplete="organization"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm font-medium text-[#0F172A] placeholder:text-[#64748B] focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/25"
                    required
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {isOwnerSetupMode && (
                <div className="rounded-xl border border-[#F59E0B] bg-[#FEF3C7]/70 px-3.5 py-2.5 text-xs font-medium text-[#78350F] flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#B45309] mt-0.5" />
                  <span>
                    Mode aktivasi pertama aktif. Masukkan email pemilik aplikasi dan buat kata sandi baru (minimal 8 karakter).
                  </span>
                </div>
              )}

              {(mode === 'register' || isOwnerSetupMode) && (
                <div>
                  <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#172A46] mb-1">
                    Nama Lengkap {isOwnerSetupMode ? '(Opsional)' : ''}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-[#475569]" />
                    <input
                      id="auth-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        isOwnerSetupMode ? 'Contoh: Andrian (Pemilik)' : 'Contoh: Ibu Sari Kusuma, S.Pd.'
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-3 text-sm focus:border-[#172A46] focus:outline-none"
                      required={!isOwnerSetupMode}
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-[#172A46] mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#475569]" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@sekolah.sch.id"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-3 text-sm focus:border-[#172A46] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-[#172A46] mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-[#475569]" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isOwnerSetupMode ? 'Minimal 8 karakter' : 'Minimal 6 karakter'}
                    className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-10 text-sm focus:border-[#172A46] focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Tampilkan atau sembunyikan kata sandi"
                    className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#B91C1C] leading-relaxed"
            >
              {error}
            </div>
          )}

          {candidates.length > 1 && isStudentMode && (
            <div className="rounded-xl border border-[#F59E0B] bg-[#FEF3C7]/60 p-3 space-y-2">
              <p className="text-xs font-bold text-[#78350F]">
                Pilih akun milikmu berdasarkan kelas/NIS (atau minta bantuan guru jika ragu):
              </p>
              <div className="space-y-1.5">
                {candidates.map((cand) => (
                  <button
                    key={cand.id}
                    type="button"
                    disabled={loading}
                    onClick={() => submitStudentCandidate(cand.id)}
                    className="w-full flex items-center justify-between rounded-lg border border-[#F59E0B]/60 bg-white px-3 py-2 text-left text-xs hover:bg-[#FEF3C7] transition-colors"
                  >
                    <div>
                      <div className="font-bold text-[#172A46]">{cand.fullName}</div>
                      <div className="text-[11px] text-[#475569]">
                        {cand.className} · Kelas {cand.gradeLevel} SD · {cand.schoolName}
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-md bg-[#172A46] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      {cand.studentIdCode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 rounded-xl py-3 text-sm font-extrabold text-white disabled:opacity-60 transition-colors shadow-xs ${
                isStudentMode
                  ? 'bg-[#C2410C] hover:bg-[#9A3412]'
                  : 'bg-[#172A46] hover:bg-[#0F1D33]'
              }`}
            >
              {loading
                ? 'Memproses...'
                : isOwnerSetupMode
                  ? 'Aktifkan Akun Pemilik'
                  : isStudentMode
                    ? mode === 'login'
                      ? 'Masuk Sekarang'
                      : 'Daftar Sekarang'
                    : mode === 'login'
                      ? 'Masuk Sekarang'
                      : 'Buat Akun'}
            </button>
            <button
              type="button"
              onClick={clearFormFields}
              disabled={loading}
              aria-label="Hapus isian formulir"
              title="Hapus isian formulir"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 text-xs font-bold text-[#475569] hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#B91C1C] transition-colors shrink-0"
            >
              <Trash2 className="h-4 w-4" />
              Hapus Isian
            </button>
          </div>
        </form>

        {/* Quick Demo Account Autofill (Admin intentionally omitted for owner-only security) */}
        <div className="mt-5 border-t border-[#D4DCE8] pt-4">
          <div className="text-[11px] font-semibold text-[#475569] mb-2">
            Isi Cepat Akun Uji Coba:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('student')}
              className="rounded-lg border border-[#F59E0B] bg-[#FEF3C7] py-1.5 text-xs font-bold text-[#78350F] hover:bg-[#FDE68A]"
            >
              Demo Siswa
            </button>
            <button
              type="button"
              onClick={() => fillDemo('teacher')}
              className="rounded-lg border border-[#CBD5E1] bg-[#EEF2F7] py-1.5 text-xs font-bold text-[#172A46] hover:bg-[#E2E8F0]"
            >
              Demo Guru
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
