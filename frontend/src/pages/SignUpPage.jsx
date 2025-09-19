import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Briefcase, Users } from 'lucide-react';
import authService from '../services/authService.js';

const SignUpPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'CUSTOMER',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleRoleChange = (role) => {
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await authService.register(formData);
      navigate('/login?registered=true');
    } catch (err) { // This is the corrected block
      setError(err.response?.data || 'An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
        </div>

        {/* --- New Sliding Role Selector --- */}
        <div className="relative flex justify-center p-1 bg-gray-200 rounded-lg">
          {/* Sliding background */}
          <div
            className={`absolute top-1 left-1 h-[calc(100%-0.5rem)] w-1/2 bg-white rounded-md shadow-md transition-transform duration-300 ease-in-out
            ${formData.role === 'PROVIDER' ? 'transform translate-x-full' : 'transform translate-x-0'}`}
          />
          
          {/* Customer Button */}
          <button
            onClick={() => handleRoleChange('CUSTOMER')}
            className={`relative z-10 w-1/2 py-2 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-300
            ${formData.role === 'CUSTOMER' ? 'text-gray-900' : 'text-gray-600'}`}
          >
            <Users size={16} /> I'm a Customer
          </button>
          
          {/* Provider Button */}
          <button
            onClick={() => handleRoleChange('PROVIDER')}
            className={`relative z-10 w-1/2 py-2 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-300
            ${formData.role === 'PROVIDER' ? 'text-gray-900' : 'text-gray-600'}`}
          >
             <Briefcase size={16} /> I'm a Provider
          </button>
        </div>


        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">{error}</div>}
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="full-name"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#111827] focus:border-[#111827] focus:z-10 sm:text-sm"
                placeholder="Full name"
              />
            </div>
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#111827] focus:border-[#111827] focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#111827] focus:border-[#111827] focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

           <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-[#111827] hover:bg-[#1f2937] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1f2937] transition-colors duration-300 disabled:bg-gray-400"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </div>
        </form>
         <div className="text-sm text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-gray-800 hover:text-gray-600">
                Sign in
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;

