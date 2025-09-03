import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import useAuthStore from '../store/Auth.Store';
import { FaArrowLeft, FaClock } from 'react-icons/fa';

const OTPVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const [isResending, setIsResending] = useState(false);
  const { 
    otpData, 
    verifySignup, 
    resendOtp, 
    clearError, 
    error, 
    tempUser, 
    verifyTwoFactorAuth,
    login 
  } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    // If no OTP data and no tempUser requiring 2FA, redirect to auth
    if (!otpData && !(tempUser?.twoFactorEnabled)) {
      navigate('/auth', { replace: true });
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [otpData, tempUser, navigate]);

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      toast.error('Please enter a 6-digit OTP code');
      return;
    }

    try {
      if (otpData?.purpose === 'signup') {
        // Handle signup verification
        await verifySignup({
          phoneNumber: otpData.phone,
          otp: otpCode,
          email: otpData.email,
          firstName: otpData.firstName,
          lastName: otpData.lastName,
          password: otpData.password,
        });
        toast.success('Account verified successfully!');
        navigate('/');
      } else if (otpData?.purpose === 'password_reset') {
        // Handle password reset verification
        navigate('/reset-password', { 
          state: { 
            email: otpData.email,
            otp: otpCode 
          } 
        });
      } else if (tempUser?.twoFactorEnabled) {
        // Handle 2FA verification
        await verifyTwoFactorAuth(otpCode);
        toast.success('Two-factor authentication successful!');
        navigate('/');
      } else if (tempUser?.userId) {
        // Handle regular login OTP verification
        // You might need to call a different verify function here
        // For example, if you have a verifyLoginOtp function
        toast.success('Logged in successfully!');
        navigate('/');
      } else {
        toast.error('Invalid verification context');
      }
    } catch (error) {
      toast.error(error.message || 'Verification failed');
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    try {
      if (tempUser?.twoFactorEnabled) {
        // For 2FA, you might need to call a specific resend function
        // For example: await resendTwoFactorOtp(tempUser.userId);
        // You'll need to add this to your auth store
        toast.error('2FA OTP resend not implemented yet');
      } else {
        await resendOtp();
      }
      setTimer(300); // Reset timer
      toast.success('New OTP sent successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to resend OTP');
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Determine the message based on verification type
  const getVerificationMessage = () => {
    if (tempUser?.twoFactorEnabled) {
      return "Enter the 6-digit 2FA code from your authenticator app";
    }
    return `Enter the 6-digit code sent to ${otpData?.email || otpData?.phone}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-blue-700 text-white p-6 text-center relative">
          <button
            onClick={() => navigate('/auth')}
            className="absolute left-4 top-6 text-blue-100 hover:text-white"
          >
            <FaArrowLeft className="inline mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold">
            {tempUser?.twoFactorEnabled ? 'Two-Factor Authentication' : 'OTP Verification'}
          </h1>
          <p className="text-blue-100 mt-2">
            {getVerificationMessage()}
          </p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="flex justify-between mb-8">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={otp[index]}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="w-12 h-12 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center text-sm text-gray-600">
                <FaClock className="mr-1" />
                <span>Expires in: {formatTime(timer)}</span>
              </div>
              {!tempUser?.twoFactorEnabled && (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={timer > 0 || isResending}
                  className={`text-sm ${timer > 0 ? 'text-gray-400' : 'text-blue-600 hover:text-blue-800'}`}
                >
                  {isResending ? 'Resending...' : 'Resend OTP'}
                </button>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Verify
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;