import { GraduationCap, ArrowLeft, UserPlus, Save, User, Mail, Key, Upload, FileSpreadsheet, CheckCircle, XCircle, ChevronDown, Search, Edit2, Trash2, Eye, Users, Download } from 'lucide-react';
import { useState } from 'react';

interface AdminUserManagementProps {
  onBack: () => void;
}

interface BulkUser {
  userId: string;
  name: string;
  email: string;
  password: string;
  department?: string;
  status: 'pending' | 'valid' | 'error';
  errorMessage?: string;
}

export function AdminUserManagement({ onBack }: AdminUserManagementProps) {
  const [view, setView] = useState<'create' | 'manage'>('create');
  const [mode, setMode] = useState<'single' | 'bulk'>('single');
  const [userRole, setUserRole] = useState<'student' | 'supervisor'>('student');
  const [formData, setFormData] = useState({
    userId: '',
    name: '',
    email: '',
    password: ''
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  
  // Bulk upload state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [bulkUsers, setBulkUsers] = useState<BulkUser[]>([]);
  const [bulkSaveStatus, setBulkSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  
  // User management state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'student' | 'supervisor'>('all');
  const [editingUser, setEditingUser] = useState<string | null>(null);
  
  // Mock user data
  const allUsers = [
    { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@student.vu.edu.au', role: 'student', created: '2024-01-15' },
    { id: 's4400124', name: 'Sarah Johnson', email: 'sarah.johnson@student.vu.edu.au', role: 'student', created: '2024-01-16' },
    { id: 's4400125', name: 'David Lee', email: 'david.lee@student.vu.edu.au', role: 'student', created: '2024-01-17' },
    { id: 's4400126', name: 'Emma Wilson', email: 'emma.wilson@student.vu.edu.au', role: 'student', created: '2024-01-18' },
    { id: 's4400127', name: 'James Anderson', email: 'james.anderson@student.vu.edu.au', role: 'student', created: '2024-01-19' },
    { id: 'e9412301', name: 'Dr. Jane Smith', email: 'jane.smith@vu.edu.au', role: 'supervisor', created: '2024-01-10' },
    { id: 'e9412302', name: 'Dr. Michael Brown', email: 'michael.brown@vu.edu.au', role: 'supervisor', created: '2024-01-12' },
    { id: 'e9412303', name: 'Dr. Robert Taylor', email: 'robert.taylor@vu.edu.au', role: 'supervisor', created: '2024-01-14' },
    { id: 'e9412304', name: 'Dr. Lisa Chen', email: 'lisa.chen@vu.edu.au', role: 'supervisor', created: '2024-01-20' },
  ];
  
  // Filter users based on search and role
  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });
  
  const handleDeleteUser = (userId: string) => {
    if (confirm(`Are you sure you want to delete user ${userId}?`)) {
      // Simulate delete API call
      console.log('Deleting user:', userId);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus('idle');
        setFormData({ userId: '', name: '', email: '', password: '' });
      }, 2000);
    }, 1000);
  };

  const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate reading and parsing the file
      setTimeout(() => {
        const mockUsers: BulkUser[] = [
          { userId: 's4400126', name: 'Emma Wilson', email: 'emma.wilson@student.vu.edu.au', password: 'student123', status: 'valid' },
          { userId: 'e9412303', name: 'Dr. Robert Taylor', email: 'robert.taylor@vu.edu.au', password: 'supervisor123', department: 'Engineering', status: 'valid' },
          { userId: 's4400127', name: 'James Anderson', email: 'james.anderson@student.vu.edu.au', password: 'student123', status: 'valid' },
          { userId: 's4400128', name: 'Sophia Martinez', email: 'sophia.martinez@student.vu.edu.au', password: 'student123', status: 'valid' },
          { userId: 'e9412304', name: 'Dr. Lisa Chen', email: 'lisa.chen@vu.edu.au', password: 'supervisor123', department: 'Computer Science', status: 'valid' }
        ];
        setBulkUsers(mockUsers);
      }, 800);
    }
  };

  const handleBulkSave = () => {
    setBulkSaveStatus('saving');

    // Simulate API call
    setTimeout(() => {
      setBulkSaveStatus('success');
      setTimeout(() => {
        setBulkSaveStatus('idle');
        setBulkUsers([]);
        setUploadedFile(null);
      }, 2000);
    }, 1000);
  };
  
  // Download CSV template
  const handleDownloadTemplate = () => {
    // Create CSV content with headers and example data
    const csvContent = [
      // Headers
      'userId,name,email,password,role,department',
      // Example student rows
      's4400101,John Smith,john.smith@student.vu.edu.au,student123,student,',
      's4400102,Maria Garcia,maria.garcia@student.vu.edu.au,student123,student,',
      's4400103,David Chen,david.chen@student.vu.edu.au,student123,student,',
      // Example supervisor rows
      'e9412305,Dr. James Wilson,james.wilson@vu.edu.au,supervisor123,supervisor,Engineering',
      'e9412306,Dr. Sarah Thompson,sarah.thompson@vu.edu.au,supervisor123,supervisor,Computer Science',
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'user_upload_template.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Create User</h1>
              <p className="text-sm text-gray-600">Victoria University - Admin</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Create New User Account</h2>
              <p className="text-sm text-gray-600">Add a student or supervisor to the system</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Role Selection */}
            <div>
              <label htmlFor="userRole" className="text-sm text-gray-700 mb-2 block">User Role</label>
              <div className="relative">
                <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  id="userRole"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as 'student' | 'supervisor')}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="student">Student</option>
                  <option value="supervisor">Supervisor</option>
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* User ID */}
            <div>
              <label htmlFor="userId" className="text-sm text-gray-700 mb-2 block">
                {userRole === 'student' ? 'Student ID' : 'Staff ID'}
              </label>
              <div className="relative">
                <Key className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="userId"
                  type="text"
                  value={formData.userId}
                  onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                  placeholder={userRole === 'student' ? 'e.g., s4400123' : 'e.g., e9412301'}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="name" className="text-sm text-gray-700 mb-2 block">
                Full Name
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={userRole === 'student' ? 'e.g., Ali Rezaei' : 'e.g., Dr. Jane Smith'}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="text-sm text-gray-700 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={
                    userRole === 'student'
                      ? 'e.g., ali.rezaei@student.vu.edu.au'
                      : 'e.g., jane.smith@vu.edu.au'
                  }
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="text-sm text-gray-700 mb-2 block">
                Initial Password
              </label>
              <div className="relative">
                <Key className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Set initial password"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                User will be prompted to change password on first login
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={saveStatus === 'saving'}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                  saveStatus === 'success'
                    ? 'bg-green-600 text-white'
                    : saveStatus === 'saving'
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {saveStatus === 'saving' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : saveStatus === 'success' ? (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Account Created!</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    <span>Create {userRole === 'student' ? 'Student' : 'Supervisor'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Bulk Upload Section */}
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Bulk Upload Users</h3>
              <p className="text-sm text-gray-600">Upload a CSV file to create multiple users at once</p>
            </div>
          </div>
          
          {/* CSV Template Download */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <FileSpreadsheet className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-blue-900 mb-1">CSV Template</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Download the CSV template below, fill it with user information, and upload it here. The template includes example data to guide you.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CSV Template</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* File Upload */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Upload Filled CSV File</label>
              <div className="flex items-center gap-3">
                <Upload className="w-5 h-5 text-gray-400" />
                <input
                  type="file"
                  accept=".csv, .xlsx"
                  onChange={handleBulkUpload}
                  className="text-sm text-gray-700"
                />
              </div>
            </div>
            {uploadedFile && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <FileSpreadsheet className="w-5 h-5 text-green-600" />
                <p className="text-sm text-gray-900 flex-1">{uploadedFile.name}</p>
                <button
                  type="button"
                  onClick={() => {
                    setUploadedFile(null);
                    setBulkUsers([]);
                  }}
                  className="text-sm text-red-600 hover:text-red-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
            {bulkUsers.length > 0 && (
              <div className="mt-4">
                <h4 className="text-gray-900 mb-2">Preview: {bulkUsers.length} Users Ready to Create</h4>
                <div className="space-y-2 mb-4">
                  {bulkUsers.map((user) => {
                    const isStudent = user.userId.startsWith('s');
                    const roleLabel = isStudent ? 'Student' : 'Supervisor';
                    
                    return (
                      <div key={user.userId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isStudent ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          <User className={`w-5 h-5 ${
                            isStudent ? 'text-blue-600' : 'text-purple-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-600">{user.userId} • {user.email}</p>
                          {user.department && (
                            <p className="text-xs text-gray-500">{user.department}</p>
                          )}
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          isStudent
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-purple-50 text-purple-700'
                        }`}>
                          {roleLabel}
                        </span>
                        {user.status === 'valid' && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                        {user.status === 'error' && (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleBulkSave}
                  disabled={bulkSaveStatus === 'saving'}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors mt-4 ${
                    bulkSaveStatus === 'success'
                      ? 'bg-green-600 text-white'
                      : bulkSaveStatus === 'saving'
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {bulkSaveStatus === 'saving' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating {bulkUsers.length} Accounts...</span>
                    </>
                  ) : bulkSaveStatus === 'success' ? (
                    <>
                      <Save className="w-5 h-5" />
                      <span>All Accounts Created Successfully!</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5" />
                      <span>Create {bulkUsers.length} Accounts</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* User Management Section */}
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Manage Users</h3>
                <p className="text-sm text-gray-600">Search, view, and manage all users</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Search and Filter */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, email, or ID"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Users className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value as 'all' | 'student' | 'supervisor')}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="all">All Users</option>
                  <option value="student">Students Only</option>
                  <option value="supervisor">Supervisors Only</option>
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            
            {/* User List */}
            {filteredUsers.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-gray-600">
                    Showing {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'}
                  </p>
                </div>
                <div className="space-y-2">
                  {filteredUsers.map((user) => {
                    const isStudent = user.role === 'student';
                    const roleLabel = isStudent ? 'Student' : 'Supervisor';
                    
                    return (
                      <div key={user.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isStudent ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          <User className={`w-5 h-5 ${
                            isStudent ? 'text-blue-600' : 'text-purple-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-600">{user.id} • {user.email}</p>
                          <p className="text-xs text-gray-500">Created: {user.created}</p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          isStudent
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-purple-50 text-purple-700'
                        }`}>
                          {roleLabel}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingUser(user.id)}
                            className="p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                            title="Edit user"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                            title="Delete user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No users found matching your search criteria</p>
                <p className="text-sm text-gray-500 mt-1">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}