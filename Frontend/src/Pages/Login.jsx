import React from 'react'
import image1 from "../assets/image_2025-07-30_10-25-49.png"
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../Store/Auth.Store';
function Login() {
     const [isLogin, setIsLogin] = useState(true);
     const [formData, setFormData] = useState({
         email: "",
         password: "",
         rememberMe: false
       });
       const [error, setError] = useState(null);
       const [isLoading, setIsLoading] = useState(false);
       const { login, initiateLoginWithOtp } = useAuthStore();
       const navigate = useNavigate();
     
     const handleSubmit = async (e) => {
       e.preventDefault();
       setError(null);
       setIsLoading(true);
     
       try {
         const result = await login({
           email: formData.email,
           password: formData.password,
           rememberMe: formData.rememberMe
         });
     
         if (result?.requiresTwoFactorAuth) {
           // Redirect to OTP verification for 2FA
           navigate('/otpverification');
         } else if (result?.requiresPinVerification) {
           navigate('/otpverification');
         } else {
           navigate("/");
         }
       } catch (error) {
         setError(error.message || 'Login failed. Please try again.');
       } finally {
         setIsLoading(false);
       }
     };
     
       const handleLoginWithOtp = async () => {
         if (!formData.email) {
           setError('Please enter your email');
           return;
         }
     
         try {
           setIsLoading(true);
           await initiateLoginWithOtp(formData.email);
         } catch (error) {
           setError(error.message || 'Failed to initiate OTP login');
         } finally {
           setIsLoading(false);
         }
       };
      const { otpData, clearError } = useAuthStore();
    
      // Clear errors when switching between login/signup
      useEffect(() => {
        clearError();
      }, [isLogin]);
    
      // Redirect to OTP verification if OTP data exists
      useEffect(() => {
        if (otpData) {
          navigate('/otpverification', { replace: true });
        }
      }, [otpData, navigate]);
    
  return (
    <div 
      className="w-full h-screen flex items-center justify-center relative"
     
    >
      {/* Overlay to darken the background */}
      <div className="absolute inset-0  bg-opacity-50"></div>

      {/* Centered content */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-lg shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Login Page</h1>
        <form>
          <div className="mb-4">
            <label 
              className="block text-gray-700 text-sm font-bold mb-2" 
              htmlFor="username"
            >
              Username
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="text"
              placeholder="Username"
            />
          </div>
          <div className="mb-4">
            <label 
              className="block text-gray-700 text-sm font-bold mb-2" 
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="Password"
            />
          </div>
          <div className="mb-6 flex items-center">
            <input type="checkbox" className="form-checkbox" />
            <span className="ml-2 text-gray-700">Remember me</span>
          </div>
          <button
            className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
