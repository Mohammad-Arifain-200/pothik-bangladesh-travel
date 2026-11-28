import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  MapPin,
  X,
} from 'lucide-react';
import { AuthUser } from './Navbar';

interface LoginViewProps {
  onLoginSuccess: (user: AuthUser) => void;
  onCancel: () => void;
}

interface StoredAccount {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

const STORAGE_KEY_ACCOUNTS = 'pothik_accounts_v1';

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccount(acc: StoredAccount) {
  const existing = readAccounts().filter(
    (item) => item.email.toLowerCase() !== acc.email.toLowerCase()
  );
  localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify([...existing, acc]));
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onCancel }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [customGoogleName, setCustomGoogleName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    const accounts = readAccounts();

    if (mode === 'login') {
      const match = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
      if (match) {
        if (match.password !== password) {
          setErrorMsg('Incorrect password. Please try again.');
          return;
        }
        onLoginSuccess({
          name: match.name,
          email: match.email,
          phone: match.phone,
          provider: 'email',
        });
        return;
      }

      // If no local record yet, allow clean sign-in with derived display name or prompt account creation
      if (accounts.length > 0) {
        setErrorMsg('No account found for this email. Switch to Create Account to register.');
        return;
      }

      const fallbackName = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
      const capitalizedName = fallbackName
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      onLoginSuccess({
        name: capitalizedName || 'Pothik Explorer',
        email: cleanEmail,
        provider: 'email',
      });
      return;
    }

    // Create Account Flow
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    saveAccount({
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim() || undefined,
      password,
    });

    onLoginSuccess({
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim() || undefined,
      provider: 'email',
    });
  };

  const handleGoogleAccountPick = (pickedName: string, pickedEmail: string) => {
    setGoogleModalOpen(false);
    onLoginSuccess({
      name: pickedName,
      email: pickedEmail,
      provider: 'google',
    });
  };

  return (
    <section className="min-h-[calc(100vh-72px)] bg-slate-50/70 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Atmospheric Visual Column */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[600px] bg-slate-900 text-white p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
          <img
            src="/assets/places/sajek-valley.jpg"
            alt="Misty green hills of Sajek Valley in Bangladesh"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/45" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
              <MapPin className="w-3.5 h-3.5" />
              <span>Pothik Traveler Account</span>
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold leading-tight [text-wrap:balance]">
              Your Passport to All 8 Divisions of Bangladesh
            </h1>
          </div>

          <div className="relative z-10 space-y-3 mt-8">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>Fast checkout with bKash, Nagad, Rocket &amp; Card</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>Save favorite treks &amp; track upcoming departures</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>Instant digital trip vouchers &amp; verified permits</span>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/70">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMsg('');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <button
                type="button"
                onClick={onCancel}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Back
              </button>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {mode === 'login' ? 'Welcome Back, Explorer' : 'Create Your Pothik Account'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
              {mode === 'login'
                ? 'Sign in with your account or continue with Google to manage bookings.'
                : 'Join thousands of travelers exploring hills, haors, and coasts across Bangladesh.'}
            </p>

            {/* Continue with Google CTA */}
            <button
              type="button"
              onClick={() => setGoogleModalOpen(true)}
              className="mt-6 w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold inline-flex items-center justify-center gap-3 shadow-xs transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <div className="h-px flex-1 bg-slate-200" />
              <span>or with email</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Arifur Rahman"
                        required
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1711-000000"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="traveler@example.com"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
              )}

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-colors cursor-pointer"
              >
                <span>{mode === 'login' ? 'Sign In to Pothik' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs sm:text-sm text-slate-600">
              {mode === 'login' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrorMsg('');
                    }}
                    className="font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Create Account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMsg('');
                    }}
                    className="font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Login here
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Google Account Chooser Dialog */}
      {googleModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGoogleModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Choose a Google Account
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGoogleModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Select an account to continue to <span className="font-semibold text-slate-800">Pothik</span>:
            </p>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() =>
                  handleGoogleAccountPick('Proma Chowdhury', 'proma1011@student.nstu.edu.bd')
                }
                className="w-full p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 flex items-center gap-3 text-left transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center shrink-0">
                  P
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">Proma Chowdhury</p>
                  <p className="text-xs text-slate-500 truncate">proma1011@student.nstu.edu.bd</p>
                </div>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!customGoogleEmail.includes('@')) return;
                handleGoogleAccountPick(
                  customGoogleName.trim() || customGoogleEmail.split('@')[0],
                  customGoogleEmail.trim()
                );
              }}
              className="mt-4 pt-4 border-t border-slate-100 space-y-2.5"
            >
              <p className="text-xs font-semibold text-slate-700">Or enter another Google email:</p>
              <input
                type="text"
                value={customGoogleName}
                onChange={(e) => setCustomGoogleName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
              />
              <input
                type="email"
                value={customGoogleEmail}
                onChange={(e) => setCustomGoogleEmail(e.target.value)}
                placeholder="name@gmail.com"
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
