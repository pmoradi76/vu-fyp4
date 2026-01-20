import { GraduationCap, Users, FileUp, Settings, BarChart3, FileText, UserPlus, ArrowRight, LogOut, Calendar } from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (view: 'projects' | 'users' | 'llm-config' | 'llm-monitor' | 'prompts' | 'calendar') => void;
  onLogout: () => void;
}

export function AdminDashboard({ onNavigate, onLogout }: AdminDashboardProps) {
  // Mock statistics
  const stats = {
    totalUsers: 156,
    totalProjects: 42,
    totalLLMCalls: 3847,
    monthlyLLMCost: 284.50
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
              <h1 className="text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Victoria University</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Statistics Overview */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">System Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-gray-600">Total Users</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.totalUsers}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-green-600" />
                <p className="text-sm text-gray-600">Active Projects</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.totalProjects}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <p className="text-sm text-gray-600">LLM Calls (30d)</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.totalLLMCalls.toLocaleString()}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-orange-600" />
                <p className="text-sm text-gray-600">LLM Cost (30d)</p>
              </div>
              <p className="text-3xl text-gray-900">${stats.monthlyLLMCost.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Create User */}
            <button
              onClick={() => onNavigate('users')}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-green-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-green-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
              </div>
              <h3 className="text-gray-900 mb-2">Create User</h3>
              <p className="text-sm text-gray-600">
                Add student or supervisor accounts (single or bulk)
              </p>
            </button>

            {/* LLM Configuration */}
            <button
              onClick={() => onNavigate('llm-config')}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-orange-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-orange-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-orange-600 transition-colors" />
              </div>
              <h3 className="text-gray-900 mb-2">LLM Configuration</h3>
              <p className="text-sm text-gray-600">
                Configure models, API settings, and prompt versions
              </p>
            </button>

            {/* LLM Monitoring */}
            <button
              onClick={() => onNavigate('llm-monitor')}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-red-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-red-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
              </div>
              <h3 className="text-gray-900 mb-2">LLM Usage & Costs</h3>
              <p className="text-sm text-gray-600">
                Monitor API calls, token usage, and cost analytics
              </p>
            </button>

            {/* Prompt Editor */}
            <button
              onClick={() => onNavigate('prompts')}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-indigo-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-indigo-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h3 className="text-gray-900 mb-2">Edit LLM Prompts</h3>
              <p className="text-sm text-gray-600">
                Manage and version control system prompts for AI feedback
              </p>
            </button>

            {/* Calendar */}
            <button
              onClick={() => onNavigate('calendar')}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="text-gray-900 mb-2">Academic Calendar</h3>
              <p className="text-sm text-gray-600">
                Define semesters, blocks, and set current academic period
              </p>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-gray-900 mb-4">Recent Activity</h2>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="divide-y divide-gray-200">
              <div className="p-4 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Project assignments uploaded</p>
                    <p className="text-xs text-gray-600">42 projects assigned to teams • 2 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="p-4 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <UserPlus className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">New supervisor added</p>
                    <p className="text-xs text-gray-600">Dr. Sarah Chen (s4400123) • 5 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="p-4 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <Settings className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">LLM configuration updated</p>
                    <p className="text-xs text-gray-600">Switched to Claude 3.5 Sonnet • 2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}