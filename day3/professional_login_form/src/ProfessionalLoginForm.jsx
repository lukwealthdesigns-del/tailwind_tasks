import { useState } from 'react';

function ProfessionalLoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert('Login successful!');
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-8 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl">🔐</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-green-100">Sign in to your NaijaStore account</p>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="
                  block 
                  text-sm 
                  font-semibold 
                  text-gray-700 
                  mb-2
                ">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="
                      w-full 
                      px-4 
                      py-4 
                      border-2 
                      border-gray-300 
                      rounded-xl 
                      text-gray-900 
                      placeholder-gray-400
                      transition-all 
                      duration-300 
                      ease-in-out
                      focus:border-green-500 
                      focus:ring-4 
                      focus:ring-green-100 
                      focus:outline-none
                      hover:border-gray-400
                    "
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="
                  block 
                  text-sm 
                  font-semibold 
                  text-gray-700 
                  mb-2
                ">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    className="
                      w-full 
                      px-4 
                      py-4 
                      border-2 
                      border-gray-300 
                      rounded-xl 
                      text-gray-900 
                      placeholder-gray-400
                      transition-all 
                      duration-300 
                      ease-in-out
                      focus:border-green-500 
                      focus:ring-4 
                      focus:ring-green-100 
                      focus:outline-none
                      hover:border-gray-400
                      pr-12
                    "
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                {/* Remember Me Checkbox */}
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="
                      w-4 
                      h-4 
                      text-green-600 
                      border-gray-300 
                      rounded 
                      focus:ring-green-500 
                      focus:ring-2
                      focus:outline-none
                      cursor-pointer
                      transition-colors 
                      duration-200
                    "
                  />
                  <label htmlFor="remember-me" className="
                    ml-2 
                    block 
                    text-sm 
                    text-gray-700 
                    cursor-pointer
                    transition-colors 
                    duration-200 
                    hover:text-gray-900
                  ">
                    Remember me
                  </label>
                </div>

                {/* Forgot Password Link */}
                <a href="#" className="
                  text-sm 
                  text-green-600 
                  font-medium 
                  hover:text-green-700 
                  transition-colors 
                  duration-200
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-green-500 
                  focus:ring-opacity-50 
                  rounded
                ">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button with Loading State */}
              <button
                type="submit"
                disabled={isLoading}
                className="
                  w-full 
                  bg-green-600 
                  text-white 
                  py-4 
                  px-6 
                  rounded-xl 
                  font-semibold 
                  text-lg
                  transition-all 
                  duration-300 
                  ease-in-out
                  hover:bg-green-700 
                  hover:shadow-lg 
                  hover:-translate-y-0.5
                  active:scale-95 
                  active:bg-green-800
                  focus:outline-none 
                  focus:ring-4 
                  focus:ring-green-500 
                  focus:ring-opacity-50
                  disabled:opacity-70 
                  disabled:cursor-not-allowed 
                  disabled:transform-none 
                  disabled:shadow-none
                  relative 
                  overflow-hidden
                  group
                "
              >
                {/* Loading Spinner */}
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-green-600">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}

                {/* Button Content */}
                <span className={`
                  flex 
                  items-center 
                  justify-center 
                  transition-all 
                  duration-300
                  ${isLoading ? 'opacity-0' : 'opacity-100'}
                `}>
                  <svg 
                    className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                      d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
                  </svg>
                  Sign In
                </span>
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="
                    w-full 
                    bg-white 
                    text-gray-700 
                    py-3 
                    px-4 
                    rounded-xl 
                    font-medium 
                    border-2 
                    border-gray-300
                    transition-all 
                    duration-300 
                    ease-in-out
                    hover:border-gray-400 
                    hover:bg-gray-50 
                    hover:shadow-md
                    focus:outline-none 
                    focus:ring-2 
                    focus:ring-gray-500 
                    focus:ring-opacity-50
                    flex 
                    items-center 
                    justify-center
                  "
                >
                  <svg className="w-5 h-5 mr-2 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </button>
                <button
                  type="button"
                  className="
                    w-full 
                    bg-white 
                    text-gray-700 
                    py-3 
                    px-4 
                    rounded-xl 
                    font-medium 
                    border-2 
                    border-gray-300
                    transition-all 
                    duration-300 
                    ease-in-out
                    hover:border-gray-400 
                    hover:bg-gray-50 
                    hover:shadow-md
                    focus:outline-none 
                    focus:ring-2 
                    focus:ring-gray-500 
                    focus:ring-opacity-50
                    flex 
                    items-center 
                    justify-center
                  "
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
              </div>
            </form>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <a href="#" className="
                  text-green-600 
                  font-semibold 
                  hover:text-green-700 
                  transition-colors 
                  duration-200
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-green-500 
                  focus:ring-opacity-50 
                  rounded
                ">
                  Sign up now
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm text-gray-600">
          <div className="flex items-center justify-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Secure & encrypted
          </div>
          <div className="flex items-center justify-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Nigerian data centers
          </div>
          <div className="flex items-center justify-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            24/7 Support
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfessionalLoginForm;