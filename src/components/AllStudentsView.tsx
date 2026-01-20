import { GraduationCap, ArrowLeft, User, Search, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface AllStudentsViewProps {
  onBack: () => void;
  onStudentClick: (studentId: string) => void;
}

interface StudentRecord {
  studentId: string;
  name: string;
  project: string;
  supervisor: string;
  sessionsComplete: number;
  totalSessions: number;
  activitiesComplete: number;
  totalActivities: number;
  status: 'On Track' | 'Needs Attention' | 'Excellent Progress';
  lastActivity: string;
}

const mockStudents: StudentRecord[] = [
  {
    studentId: 'S123456',
    name: 'Ali Rezaei',
    project: 'AI-Based Energy Optimisation System',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 4,
    totalSessions: 11,
    activitiesComplete: 12,
    totalActivities: 33,
    status: 'On Track',
    lastActivity: '2 days ago'
  },
  {
    studentId: 'S123457',
    name: 'Sara Nguyen',
    project: 'AI-Based Energy Optimisation System',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 4,
    totalSessions: 11,
    activitiesComplete: 11,
    totalActivities: 33,
    status: 'On Track',
    lastActivity: '1 day ago'
  },
  {
    studentId: 'S123458',
    name: 'John Lee',
    project: 'AI-Based Energy Optimisation System',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 3,
    totalSessions: 11,
    activitiesComplete: 9,
    totalActivities: 33,
    status: 'On Track',
    lastActivity: '3 days ago'
  },
  {
    studentId: 'S124001',
    name: 'Emma Wilson',
    project: 'Blockchain-Based Supply Chain Tracking',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 5,
    totalSessions: 11,
    activitiesComplete: 15,
    totalActivities: 33,
    status: 'Excellent Progress',
    lastActivity: '5 hours ago'
  },
  {
    studentId: 'S124002',
    name: 'Michael Chen',
    project: 'Blockchain-Based Supply Chain Tracking',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 2,
    totalSessions: 11,
    activitiesComplete: 6,
    totalActivities: 33,
    status: 'Needs Attention',
    lastActivity: '1 week ago'
  },
  {
    studentId: 'S124003',
    name: 'Priya Patel',
    project: 'Real-Time Traffic Prediction Using Deep Learning',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 4,
    totalSessions: 11,
    activitiesComplete: 12,
    totalActivities: 33,
    status: 'On Track',
    lastActivity: '1 day ago'
  },
  {
    studentId: 'S124004',
    name: 'David Martinez',
    project: 'Real-Time Traffic Prediction Using Deep Learning',
    supervisor: 'Dr Jane Smith',
    sessionsComplete: 3,
    totalSessions: 11,
    activitiesComplete: 9,
    totalActivities: 33,
    status: 'On Track',
    lastActivity: '4 days ago'
  }
];

export function AllStudentsView({ onBack, onStudentClick }: AllStudentsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.project.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: StudentRecord['status']) => {
    switch (status) {
      case 'Excellent Progress':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs">
            <CheckCircle className="w-3 h-3" />
            <span>Excellent Progress</span>
          </div>
        );
      case 'On Track':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs">
            <Clock className="w-3 h-3" />
            <span>On Track</span>
          </div>
        );
      case 'Needs Attention':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs">
            <AlertTriangle className="w-3 h-3" />
            <span>Needs Attention</span>
          </div>
        );
    }
  };

  const getProgressPercentage = (complete: number, total: number) => {
    return Math.round((complete / total) * 100);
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
              <h1 className="text-gray-900">Final Year Project Management</h1>
              <p className="text-sm text-gray-600">Victoria University</p>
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

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-2">All Students Overview</h2>
          <p className="text-gray-600">Comprehensive view of all supervised students across projects</p>
          <div className="mt-4 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-600" />
              <span className="text-gray-700">{mockStudents.length} Total Students</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">
                {mockStudents.filter(s => s.status === 'Excellent Progress').length} Excellent Progress
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-gray-700">
                {mockStudents.filter(s => s.status === 'On Track').length} On Track
              </span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <span className="text-gray-700">
                {mockStudents.filter(s => s.status === 'Needs Attention').length} Needs Attention
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, ID, or project..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Student</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Project</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Sessions Progress</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Activities Progress</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Last Activity</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.studentId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-900 max-w-xs">{student.project}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-gray-900 mb-1">
                          {student.sessionsComplete}/{student.totalSessions} sessions
                        </p>
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${getProgressPercentage(student.sessionsComplete, student.totalSessions)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-gray-900 mb-1">
                          {student.activitiesComplete}/{student.totalActivities} activities
                        </p>
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-600 rounded-full"
                            style={{ width: `${getProgressPercentage(student.activitiesComplete, student.totalActivities)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(student.status)}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{student.lastActivity}</p>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => onStudentClick(student.studentId)}
                        className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                      >
                        View History
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-gray-500">No students found matching your search.</p>
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Excellent Progress</p>
                <p className="text-2xl text-gray-900">
                  {mockStudents.filter(s => s.status === 'Excellent Progress').length}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Students exceeding expectations
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">On Track</p>
                <p className="text-2xl text-gray-900">
                  {mockStudents.filter(s => s.status === 'On Track').length}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Students progressing as expected
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Needs Attention</p>
                <p className="text-2xl text-gray-900">
                  {mockStudents.filter(s => s.status === 'Needs Attention').length}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Students requiring follow-up
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
