import { GraduationCap, User, Users, LogOut } from 'lucide-react';
import { SessionCard } from './SessionCard';
import { STUDENT_USER, PROJECT_INFO } from '../constants/demoUsers';

const sessions = [
  { id: 1, title: 'Introduction & Planning', status: 'Feedback Complete' as const },
  { id: 2, title: 'Requirements Analysis', status: 'Feedback Complete' as const },
  { id: 3, title: 'Assessment 1', status: 'Feedback Received' as const },
  { id: 4, title: 'Design Phase', status: 'Feedback Complete' as const },
  { id: 5, title: 'Implementation', status: 'Draft Submitted' as const },
  { id: 6, title: 'Testing', status: 'Not Started' as const },
  { id: 7, title: 'Refinement', status: 'Not Started' as const },
  { id: 8, title: 'Assessment 2', status: 'Not Started' as const },
  { id: 9, title: 'Integration', status: 'Not Started' as const },
  { id: 10, title: 'Final Improvements', status: 'Not Started' as const },
  { id: 11, title: 'Final Assessment', status: 'Not Started' as const },
];

interface DashboardProps {
  onSessionClick: (sessionId: number) => void;
  onViewHistory: (sessionId: number) => void;
  onLogout: () => void;
}

export function Dashboard({ onSessionClick, onViewHistory, onLogout }: DashboardProps) {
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
              <h1 className="text-gray-900">Final Year Project Management</h1>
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

      {/* Project Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-gray-900 mb-2">{PROJECT_INFO.title}</h2>
              <p className="text-gray-600 max-w-3xl">
                {PROJECT_INFO.description}
              </p>
            </div>
          </div>
          
          {/* Project Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Student</p>
                <p className="text-gray-900">{STUDENT_USER.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Supervisor</p>
                <p className="text-gray-900">{PROJECT_INFO.supervisorName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Student ID</p>
                <p className="text-gray-900">{STUDENT_USER.id}</p>
              </div>
            </div>
          </div>

          {/* Team Members Section */}
          <div className="mt-6 p-5 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-700" />
              <h3 className="text-blue-900 font-medium">Project Team Members</h3>
            </div>
            <div className="space-y-3">
              {PROJECT_INFO.teamMembers.map((member) => {
                const isCurrentUser = member.id === STUDENT_USER.id;
                return (
                  <div
                    key={member.id}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      isCurrentUser ? 'bg-blue-100 border-2 border-blue-400' : 'bg-white'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                      isCurrentUser ? 'bg-blue-600' : 'bg-gray-400'
                    }`}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`font-medium ${isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                          {member.name}
                        </p>
                        {isCurrentUser && (
                          <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{member.role}</p>
                      <p className="text-xs text-gray-500">{member.email}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar - Project Sessions */}
          <aside className="w-80 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-4">Project Sessions</h3>
              <div className="space-y-3">
                {sessions.map((session) => (
                  <SessionCard key={session.id} session={session} onClick={() => onSessionClick(session.id)} onViewHistory={() => onViewHistory(session.id)} />
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <h3 className="text-gray-900 mb-4">Project Overview</h3>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-6">
                  This project focuses on designing and implementing an intelligent system to optimise energy usage using data analytics and AI techniques.
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Assessment Note:</strong> Sessions 3, 8, and 11 are assessed.
                  </p>
                </div>
              </div>

              {/* Additional Project Details */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-gray-900 mb-4">Project Milestones</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Assessment 1</div>
                    <div className="text-gray-900">Feedback Received</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Assessment 2</div>
                    <div className="text-gray-900">Upcoming</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Final Assessment</div>
                    <div className="text-gray-900">Upcoming</div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}