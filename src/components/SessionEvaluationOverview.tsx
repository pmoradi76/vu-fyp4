import { GraduationCap, ArrowLeft, User, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface SessionEvaluationOverviewProps {
  projectId: number;
  sessionId: number;
  onBack: () => void;
  onEvaluateStudent: (studentId: string) => void;
}

interface StudentEvaluation {
  studentId: string;
  studentName: string;
  evaluationStatus: 'Not Evaluated' | 'Evaluated' | 'In Progress';
  completedActivities: number;
  totalActivities: number;
}

const projectData: Record<number, { title: string }> = {
  1: { title: 'AI-Based Energy Optimisation' },
  2: { title: 'Smart Traffic Management System' },
  3: { title: 'Healthcare Appointment Scheduler' },
  4: { title: 'E-Learning Platform Analytics' },
  5: { title: 'Financial Portfolio Tracker' },
  6: { title: 'IoT Home Automation System' },
  7: { title: 'Blockchain Supply Chain Tracker' },
  8: { title: 'Machine Learning Image Recognition' },
  9: { title: 'Social Media Sentiment Analysis' },
  10: { title: 'Cybersecurity Threat Detection' }
};

const sessionNames: Record<number, string> = {
  1: 'Project Initiation',
  2: 'Requirements Analysis',
  3: 'Planning Phase',
  4: 'Design Phase',
  5: 'Development Sprint 1',
  6: 'Development Sprint 2',
  7: 'Testing Phase',
  8: 'Integration',
  9: 'Deployment Preparation',
  10: 'Final Review',
  11: 'Project Conclusion'
};

// Mock evaluation data - Session 1 is completed
const mockEvaluations: Record<number, Record<number, StudentEvaluation[]>> = {
  1: {
    1: [
      {
        studentId: 'S123456',
        studentName: 'Ali Rezaei',
        evaluationStatus: 'Evaluated',
        completedActivities: 3,
        totalActivities: 3
      },
      {
        studentId: 'S123457',
        studentName: 'Sara Nguyen',
        evaluationStatus: 'Not Evaluated',
        completedActivities: 3,
        totalActivities: 3
      },
      {
        studentId: 'S123458',
        studentName: 'John Lee',
        evaluationStatus: 'Not Evaluated',
        completedActivities: 3,
        totalActivities: 3
      }
    ],
    4: [
      {
        studentId: 'S123456',
        studentName: 'Ali Rezaei',
        evaluationStatus: 'Evaluated',
        completedActivities: 3,
        totalActivities: 3
      },
      {
        studentId: 'S123457',
        studentName: 'Sara Nguyen',
        evaluationStatus: 'In Progress',
        completedActivities: 3,
        totalActivities: 3
      },
      {
        studentId: 'S123458',
        studentName: 'John Lee',
        evaluationStatus: 'Not Evaluated',
        completedActivities: 3,
        totalActivities: 3
      }
    ]
  }
};

export function SessionEvaluationOverview({ projectId, sessionId, onBack, onEvaluateStudent }: SessionEvaluationOverviewProps) {
  const project = projectData[projectId] || projectData[1];
  const sessionName = sessionNames[sessionId] || 'Session';
  const students = mockEvaluations[projectId]?.[sessionId] || [];

  const evaluatedCount = students.filter(s => s.evaluationStatus === 'Evaluated').length;
  const totalStudents = students.length;

  const getStatusBadge = (status: StudentEvaluation['evaluationStatus']) => {
    switch (status) {
      case 'Evaluated':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-sm">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Evaluated</span>
          </div>
        );
      case 'In Progress':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>In Progress</span>
          </div>
        );
      case 'Not Evaluated':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Not Evaluated</span>
          </div>
        );
    }
  };

  const getProgressColor = (status: StudentEvaluation['evaluationStatus']) => {
    switch (status) {
      case 'Evaluated':
        return 'border-green-200 bg-green-50';
      case 'In Progress':
        return 'border-blue-200 bg-blue-50';
      case 'Not Evaluated':
        return 'border-yellow-200 bg-yellow-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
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
              <span>Back to Session</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-2">Session Evaluation – Session {sessionId}</h2>
          <div className="flex items-center gap-2 text-gray-600">
            <FileText className="w-4 h-4" />
            <p>{project.title}</p>
            <span className="text-gray-400">•</span>
            <p>{sessionName}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Progress Summary */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Evaluation Progress</h3>
            <div className="text-sm text-gray-600">
              {evaluatedCount} of {totalStudents} students evaluated
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-green-600 h-full transition-all duration-500 rounded-full"
              style={{ width: `${totalStudents > 0 ? (evaluatedCount / totalStudents) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Note Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-900 mb-1">Session Evaluation Guidelines</p>
              <p className="text-sm text-gray-700">
                Session evaluation considers all activities completed by the student in this session. 
                Review their work across Session Start, Session Mid-Point, and Session End activities 
                before providing a comprehensive evaluation.
              </p>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
            <h3 className="text-gray-900">Students</h3>
            <p className="text-sm text-gray-600 mt-1">Evaluate each student's performance in this session</p>
          </div>

          <div className="divide-y divide-gray-200">
            {students.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-gray-500">No students to evaluate</p>
              </div>
            ) : (
              students.map((student) => (
                <div 
                  key={student.studentId}
                  className={`p-6 hover:bg-gray-50 transition-colors border-l-4 ${getProgressColor(student.evaluationStatus)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      {/* Student Avatar */}
                      <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-7 h-7 text-blue-600" />
                      </div>

                      {/* Student Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-gray-900">{student.studentName}</h4>
                          {getStatusBadge(student.evaluationStatus)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Student ID: {student.studentId}</span>
                          <span>•</span>
                          <span>Completed Activities: {student.completedActivities}/{student.totalActivities}</span>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => onEvaluateStudent(student.studentId)}
                        className={`px-6 py-2 rounded-lg transition-colors ${
                          student.evaluationStatus === 'Evaluated'
                            ? 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                        }`}
                      >
                        {student.evaluationStatus === 'Evaluated' ? 'View/Edit Evaluation' : 'Evaluate Student'}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Action Summary */}
        {students.length > 0 && evaluatedCount < totalStudents && (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-700" />
              <p className="text-sm text-yellow-900">
                {totalStudents - evaluatedCount} {totalStudents - evaluatedCount === 1 ? 'student' : 'students'} still need to be evaluated
              </p>
            </div>
          </div>
        )}

        {/* All Complete Message */}
        {students.length > 0 && evaluatedCount === totalStudents && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-700" />
              <p className="text-sm text-green-900">
                All students have been evaluated for this session
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}