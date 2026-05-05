import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignUp = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }
    if (form.password.length < 8) {
      return setError('Password must be at least 8 characters.');
    }

    setLoading(true);
    try {
      const data = await register(form.name.trim(), form.email.trim(), form.password);
      // Redirect to OTP verification — pass along userId & email
      navigate('/verify', {
        state: {
          userId: data.userId,
          email: form.email.trim(),
          // In dev mode the server returns the OTP directly — show hint if present
          devOtp: data.devOtp,
        },
      });
    } catch (err) {
      const d = err.response?.data;
      setError(
        d?.errors?.length
          ? d.errors.map((e) => e.msg).join(' · ')
          : d?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-16 font-sans text-slate-900 pb-12">
      <div className="w-full max-w-[440px] px-6">
        <h1 className="text-2xl font-bold mb-2 tracking-tight">
          Create your account
        </h1>
        <p className="text-slate-600 text-[15px] mb-8 leading-snug">
          Access all that Coinbase has to offer with a single account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="signup-name">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={set('name')}
              autoComplete="name"
              required
              className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="signup-email">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              placeholder="Your email address"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
              required
              className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={set('password')}
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="signup-confirm">
              Confirm Password
            </label>
            <input
              id="signup-confirm"
              type="password"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={set('confirmPassword')}
              autoComplete="new-password"
              required
              className="w-full px-4 py-4 rounded-xl border border-slate-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] placeholder-slate-500 font-medium transition-all"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0052FF] text-white font-bold py-4 rounded-[100px] hover:bg-[#1a5cff] disabled:opacity-60 transition-colors"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <div className="flex items-center my-8 text-slate-400 text-xs font-bold uppercase tracking-wider">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="px-4">OR</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 bg-[#F2F4F7] hover:bg-[#E2E8F0] text-slate-900 font-bold py-4 rounded-[100px] transition-colors relative">
            <div className="absolute left-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
              </svg>
            </div>
            Sign up with Google
          </button>

          <button className="w-full flex items-center justify-center gap-2 bg-[#F2F4F7] hover:bg-[#E2E8F0] text-slate-900 font-bold py-4 rounded-[100px] transition-colors relative">
            <div className="absolute left-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05,10.42c-0.03-2.45,2.02-3.64,2.11-3.69c-1.14-1.65-2.91-1.89-3.53-1.92c-1.5-0.15-2.94,0.88-3.71,0.88c-0.77,0-1.95-0.86-3.18-0.83c-1.61,0.02-3.11,0.92-3.95,2.36C3.06,10.15,4.36,14.59,5.77,16.63c0.69,1,1.49,2.1,2.57,2.07c1.04-0.03,1.44-0.66,2.71-0.66c1.26,0,1.64,0.66,2.73,0.64c1.11-0.01,1.8-1,2.48-2c0.79-1.14,1.12-2.25,1.14-2.31C17.38,14.35,17.08,12.87,17.05,10.42z M12.02,4.64c0.57-0.7,0.95-1.66,0.84-2.63c-0.84,0.04-1.87,0.57-2.46,1.29c-0.53,0.63-0.98,1.61-0.86,2.56C10.46,5.92,11.41,5.37,12.02,4.64z" />
              </svg>
            </div>
            Sign up with Apple
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="font-bold text-sm">
            Already have an account?{' '}
            <Link to="/signin" className="text-[#0052FF] hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <div className="text-center mt-8 text-xs text-slate-500 max-w-[340px] mx-auto leading-relaxed">
          By creating an account you certify that you are over the age of 18 and agree to our{' '}
          <a href="#" className="underline hover:text-slate-800">Privacy Policy</a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-slate-800">Cookie Policy</a>.
        </div>
      </div>
    </div>
  );
};

export default SignUp;
