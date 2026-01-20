import { GraduationCap, CheckCircle, Calendar, RefreshCw, FileCheck } from 'lucide-react';

interface SessionApprovedProps {
  sessionId: number;
  activityTitle: string;
  approvalDate: string;
  revisionCount: number;
  onReturnToDashboard: () => void;
}

export function SessionApproved({ sessionId, activityTitle, approvalDate, revisionCount, onReturnToDashboard }: SessionApprovedProps) {
  const getSessionName = (sessionId: number) => {
    const sessionNames: { [key: number]: string } = {
      1: "Project Initiation",
      2: "Requirements Analysis",
      3: "Planning Phase",
      4: "Design Phase",
      5: "Development Sprint 1",
      6: "Development Sprint 2",
      7: "Testing Phase",
      8: "Integration",
      9: "Deployment Preparation",
      10: "Final Review",
      11: "Project Conclusion"
    };
    return sessionNames[sessionId] || `Session ${sessionId}`;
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
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-2xl w-full">
          {/* Success Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-14 h-14 text-green-600" />
            </div>
          </div>

          {/* Page Title */}
          <div className="text-center mb-8">
            <h2 className="text-gray-900 mb-3">Session Approved</h2>
            <p className="text-lg text-gray-600">
              Congratulations! You have successfully completed all requirements.
            </p>
          </div>

          {/* Confirmation Banner */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-900">
                  Your <span className="font-semibold">{activityTitle}</span> submission has been approved.
                </p>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <h3 className="text-gray-900 mb-6">Completion Details</h3>
            
            <div className="space-y-4">
              {/* Session */}
              <div className="flex items-start gap-4">
                <FileCheck className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Session</p>
                  <p className="text-gray-900">Session {sessionId} – {getSessionName(sessionId)}</p>
                </div>
              </div>

              {/* Activity */}
              <div className="flex items-start gap-4">
                <FileCheck className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Activity</p>
                  <p className="text-gray-900">{activityTitle}</p>
                </div>
              </div>

              {/* Approval Date */}
              <div className="flex items-start gap-4">
                <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Approval Date</p>
                  <p className="text-gray-900">{approvalDate}</p>
                </div>
              </div>

              {/* Revisions */}
              <div className="flex items-start gap-4">
                <RefreshCw className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Revisions Completed</p>
                  <p className="text-gray-900">
                    {revisionCount} {revisionCount === 1 ? 'revision' : 'revisions'} completed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onReturnToDashboard}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            Return to Dashboard
          </button>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Your work has been saved and is available for review at any time.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
