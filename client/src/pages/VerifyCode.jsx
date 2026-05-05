import { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Logo from '../components/ui/Logo';
import { useAuth } from '../context/AuthContext';

const RESEND_SECONDS = 30;

const VerifyCode = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyEmail, resendOtp } = useAuth();

  const email  = location.state?.email  || 'your email';
  const userId = location.state?.userId || null;
  // In development the server returns the OTP so we can show it as a hint
  const devOtp = location.state?.devOtp || null;

  const [code, setCode]       = useState(['', '', '', '', '', '']);
  const [timer, setTimer]     = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const inputRefs = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) { setCanResend(true); return; }
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  // Auto-submit when all 6 digits are filled
  const codeStr = code.join('');
  useEffect(() => {
    if (codeStr.length === 6 && !codeStr.includes('')) {
      handleVerify(codeStr);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [codeStr]);

  const focusInput = useCallback((index) => {
    inputRefs.current[index]?.focus();
  }, []);

  const handleChange = (index, value) => {
    if (value && !/^\d$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) focusInput(index + 1);
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      focusInput(index - 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const newCode = [...code];
    for (let i = 0; i < 6; i++) newCode[i] = pasted[i] || '';
    setCode(newCode);
    focusInput(Math.min(pasted.length, 5));
  };

  const handleVerify = async (otp) => {
    if (!userId) {
      setError('Session expired. Please sign up again.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await verifyEmail(userId, otp);
      setSuccess('Email verified! Redirecting to sign in…');
      setTimeout(() => navigate('/signin', { replace: true }), 1500);
    } catch (err) {
      const d = err.response?.data;
      setError(d?.errors?.length ? d.errors.map((e) => e.msg).join(' · ') : d?.message || 'Invalid or expired code. Please try again.');
      setCode(['', '', '', '', '', '']);
      focusInput(0);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!userId) return;
    setError('');
    try {
      await resendOtp(userId);
      setTimer(RESEND_SECONDS);
      setCanResend(false);
      setSuccess('A new code has been sent.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      const d = err.response?.data;
      setError(d?.message || 'Failed to resend code.');
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    handleVerify(codeStr);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] flex flex-col">
      {/* Top bar with logo */}
      <div className="px-6 pt-5">
        <a href="/">
          <Logo height={28} className="brightness-0 invert" />
        </a>
      </div>

      {/* Centered content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-[390px]">
          <h1 className="text-[1.75rem] font-bold text-white mb-2">
            Enter the code we emailed you
          </h1>
          <p className="text-[0.9375rem] text-[#8A919E] mb-6 leading-6">
            Check your email <span className="font-semibold text-white">{email}</span>.
            This helps us keep your account secure by verifying that it&apos;s really you.
          </p>

          {/* Dev mode OTP hint */}
          {devOtp && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-sm">
              <span className="font-semibold">Dev OTP:</span> <span className="font-mono tracking-widest">{devOtp}</span>
            </div>
          )}

          {/* Label */}
          <p className="text-[0.875rem] font-semibold text-white mb-3">Enter 6-digit code</p>

          {/* 6-digit code inputs */}
          <form onSubmit={handleManualSubmit}>
            <div className="flex gap-3 mb-4">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={i === 0 ? handlePaste : undefined}
                  disabled={loading}
                  className={`
                    w-12 h-14 text-center text-xl font-semibold
                    rounded-xl border bg-[#1E2025] text-white
                    outline-none transition-colors
                    ${digit ? 'border-[#0052FF]' : 'border-[#2C2F36]'}
                    focus:border-[#0052FF]
                    disabled:opacity-50
                  `}
                />
              ))}
            </div>

            {error && (
              <p className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</p>
            )}
            {success && (
              <p className="mb-4 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">{success}</p>
            )}

            {/* Manual submit (for when auto-submit doesn't fire) */}
            <button
              type="submit"
              disabled={loading || codeStr.length < 6}
              className="w-full h-14 rounded-full font-semibold text-[0.9375rem] bg-[#0052FF] hover:bg-[#1a5cff] text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            >
              {loading ? 'Verifying…' : 'Verify'}
            </button>
          </form>

          {/* Resend button */}
          <button
            onClick={canResend ? handleResend : undefined}
            disabled={!canResend}
            className={`
              w-full h-14 rounded-full font-semibold text-[0.9375rem]
              transition-colors mb-6
              ${canResend
                ? 'bg-[#5B8DEF] hover:bg-[#4A7DE0] text-white cursor-pointer'
                : 'bg-[#1E2025] text-[#5B616E] cursor-not-allowed'
              }
            `}
          >
            {canResend ? 'Resend code' : `Resend code in ${timer}s`}
          </button>

          {/* 2FA link */}
          <p className="text-center text-[0.875rem] text-white">
            Can&apos;t access?{' '}
            <Link to="#" className="text-[#0052FF] hover:underline font-medium">
              Update your 2FA
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyCode;
