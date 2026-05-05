import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('email'); // 'email' | 'password'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailContinue = (e) => {
    e.preventDefault();
    if (!email.trim()) return setError('Please enter your email address.');
    setError('');
    setStep('password');
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const d = err.response?.data;
      // If email not verified, redirect to verify page
      if (err.response?.status === 403 && d?.userId) {
        navigate('/verify', { state: { email, userId: d.userId } });
        return;
      }
      setError(d?.errors?.length ? d.errors.map((e) => e.msg).join(' · ') : d?.message || 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-24 font-sans text-slate-900 pb-12">
      <div className="w-full max-w-[440px] px-6">
        <h1 className="text-2xl font-bold mb-8 text-center tracking-tight">
          Sign in to Coinbase
        </h1>

        {step === 'email' ? (
          <form onSubmit={handleEmailContinue} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="signin-email">
                Email
              </label>
              <input
                id="signin-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                autoComplete="email"
                required
                className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#0052FF] text-white font-bold py-4 rounded-[100px] hover:bg-[#1a5cff] transition-colors"
            >
              Continue
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignIn} className="space-y-6">
            {/* Show email with a back button */}
            <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-sm text-slate-700 flex-1 truncate">{email}</span>
              <button
                type="button"
                onClick={() => { setStep('email'); setError(''); setPassword(''); }}
                className="text-xs text-[#0052FF] font-semibold hover:underline shrink-0"
              >
                Change
              </button>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="signin-password">
                Password
              </label>
              <input
                id="signin-password"
                type="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                autoComplete="current-password"
                required
                autoFocus
                className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
            )}
            <div className="text-right -mt-2">
              <Link to="/forgot-password" className="text-sm text-[#0052FF] hover:underline font-medium">
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0052FF] text-white font-bold py-4 rounded-[100px] hover:bg-[#1a5cff] disabled:opacity-60 transition-colors"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        )}

        <div className="flex items-center my-8 text-slate-400 text-xs font-bold uppercase tracking-wider">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="px-4">OR</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 bg-[#F2F4F7] hover:bg-[#E2E8F0] text-slate-900 font-bold py-4 rounded-[100px] transition-colors relative">
            <div className="absolute left-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            Sign in with Passkey
          </button>

          <button className="w-full flex items-center justify-center gap-2 bg-[#F2F4F7] hover:bg-[#E2E8F0] text-slate-900 font-bold py-4 rounded-[100px] transition-colors relative">
            <div className="absolute left-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
              </svg>
            </div>
            Sign in with Google
          </button>

          <button className="w-full flex items-center justify-center gap-2 bg-[#F2F4F7] hover:bg-[#E2E8F0] text-slate-900 font-bold py-4 rounded-[100px] transition-colors relative">
            <div className="absolute left-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05,10.42c-0.03-2.45,2.02-3.64,2.11-3.69c-1.14-1.65-2.91-1.89-3.53-1.92c-1.5-0.15-2.94,0.88-3.71,0.88c-0.77,0-1.95-0.86-3.18-0.83c-1.61,0.02-3.11,0.92-3.95,2.36C3.06,10.15,4.36,14.59,5.77,16.63c0.69,1,1.49,2.1,2.57,2.07c1.04-0.03,1.44-0.66,2.71-0.66c1.26,0,1.64,0.66,2.73,0.64c1.11-0.01,1.8-1,2.48-2c0.79-1.14,1.12-2.25,1.14-2.31C17.38,14.35,17.08,12.87,17.05,10.42z M12.02,4.64c0.57-0.7,0.95-1.66,0.84-2.63c-0.84,0.04-1.87,0.57-2.46,1.29c-0.53,0.63-0.98,1.61-0.86,2.56C10.46,5.92,11.41,5.37,12.02,4.64z" />
              </svg>
            </div>
            Sign in with Apple
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="font-bold text-sm">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-[#0052FF] hover:underline">
              Sign up
            </Link>
          </p>
        </div>

        <div className="text-center mt-8 text-xs text-slate-500 max-w-[340px] mx-auto leading-relaxed">
          Not your device? Use a private window. See our{' '}
          <a href="#" className="underline hover:text-slate-800">Privacy Policy</a>{' '}
          for more info.
        </div>
      </div>
    </div>
  );
};

export default SignIn;
