import React,{ useState} from 'react';
import image1 from "../assets/image_2025-07-30_10-25-49.png";
import { Link } from 'react-router-dom';
import useAuthStore from '../Store/Auth.Store';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
function Register() {
     const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        agreeToTerms: false
      });
      const [error, setError] = useState(null);
      const [isLoading, setIsLoading] = useState(false);
      const { initiateSignup } = useAuthStore();
      const navigate = useNavigate();
    
      const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
    
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return;
        }
    
        if (!formData.agreeToTerms) {
          setError('You must agree to the terms and conditions');
          return;
        }
    
        setIsLoading(true);
    
        try {
          await initiateSignup({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password
          });
          toast.success('Verification OTP sent! Please check your email.');
        } catch (error) {
          setError(error.message || 'Signup failed. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
    
  return (
    <div
      className="w-full h-min flex items-center justify-center relative"
      
    >
      {/* Overlay */}
      <div className="absolute inset-0  bg-opacity-50"></div>

      {/* Registration Card */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Create an Account</h1>
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              First Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Surafel"
              value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
           <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              LastName
            </label>
            <input
              id="name"
              type="text"
              placeholder="Wondu"
            value={formData.lastName}
            onChange={(e)=> setFormData({ ...formData, lastName: e.target.value })}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
           <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Phone Number
            </label>
            <input
              id="name"
              type="text"
              placeholder="+251........"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@email.com"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="********"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                value={formData.password}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirm-password">
              Confirm Password
            </label>
            <input
              id="confirm-password"
              type="password"
              placeholder="********"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
            {/* Terms and Conditions */}
            <div className="mb-4 flex items-center">
                <input type='checkbox' checked={formData.agreeToTerms} onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })} />
                <label className="ml-2 text-gray-700">I agree to the terms and conditions</label>
            </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Register
          </button>

          {/* Link to Login */}
          <p className="mt-4 text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
