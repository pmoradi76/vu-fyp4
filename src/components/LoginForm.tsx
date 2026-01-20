import { useState } from 'react';
import { Mail, Lock, HelpCircle, GraduationCap, UserCog, Shield, Info } from 'lucide-react';
import { DEMO_CREDENTIALS, validateCredentials } from '../constants/demoUsers';

export function LoginForm({ onLogin }: { onLogin: (role: 'student' | 'supervisor' | 'admin') => void }) {
  const [email, setEmail] = useState(DEMO_CREDENTIALS.student.id);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.student.password);
  const [role, setRole] = useState<'student' | 'supervisor' | 'admin'>('student');
  const [error, setError] = useState<string>('');

  const handleRoleChange = (newRole: 'student' | 'supervisor' | 'admin') => {
    setRole(newRole);
    // Auto-fill credentials based on role
    setEmail(DEMO_CREDENTIALS[newRole].id);
    setPassword(DEMO_CREDENTIALS[newRole].password);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate credentials
    const validation = validateCredentials(email, password);
    
    if (validation.valid && validation.role) {
      console.log('Login successful:', { user: validation.user, role: validation.role });
      onLogin(validation.role);
    } else {
      setError('Invalid credentials. Please use the demo credentials provided above.');
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Demo Credentials Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 mb-2">
              <strong>Demo Mode:</strong> Credentials auto-fill when you select a role
            </p>
            <div className="text-xs text-blue-700 space-y-1">
              <p><strong>Student:</strong> {DEMO_CREDENTIALS.student.id} / {DEMO_CREDENTIALS.student.password}</p>
              <p><strong>Supervisor:</strong> {DEMO_CREDENTIALS.supervisor.id} / {DEMO_CREDENTIALS.supervisor.password}</p>
              <p><strong>Admin:</strong> {DEMO_CREDENTIALS.admin.id} / {DEMO_CREDENTIALS.admin.password}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="text-center mb-8">
        <h2 className="text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-600">
          Sign in to access your projects and coursework
        </p>
      </div>

      {/* Login Form Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-gray-700 mb-3">
              Log in as:
            </label>
            <div className="space-y-3">
              {/* Student Radio */}
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={role === 'student'}
                  onChange={(e) => handleRoleChange(e.target.value as 'student' | 'supervisor' | 'admin')}
                  className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-900">Student</span>
                </div>
              </label>

              {/* Supervisor Radio */}
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="role"
                  value="supervisor"
                  checked={role === 'supervisor'}
                  onChange={(e) => handleRoleChange(e.target.value as 'student' | 'supervisor' | 'admin')}
                  className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <UserCog className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-gray-900">Supervisor</span>
                </div>
              </label>

              {/* Admin Radio */}
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === 'admin'}
                  onChange={(e) => handleRoleChange(e.target.value as 'student' | 'supervisor' | 'admin')}
                  className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-gray-900">Administrator</span>
                </div>
              </label>
            </div>
          </div>

          {/* Email/ID Input */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-gray-700 mb-2"
            >
              Email or Staff / Student ID
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="student@university.edu or S123456"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-gray-700 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            Log In
          </button>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-700 text-center">{error}</p>
            </div>
          )}

          {/* Helper Text */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Your selected role determines which dashboard you will access.
            </p>
          </div>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Need assistance?</span>
          </div>
        </div>

        {/* Secondary Links */}
        <div className="space-y-3">
          <a
            href="#forgot-password"
            className="block text-center text-blue-600 hover:text-blue-700 transition-colors"
          >
            Forgot password?
          </a>
          <a
            href="#contact-support"
            className="flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Need help? Contact IT Support</span>
          </a>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          First time here?{' '}
          <a href="#registration" className="text-blue-600 hover:text-blue-700">
            Activate your student account
          </a>
        </p>
      </div>
    </div>
  );
}