import { GraduationCap, ArrowLeft, Users, FileText, Sparkles, Send, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface SupervisorSessionManagementProps {
  onBack: () => void;
  sessionNumber: number;
  sessionTitle: string;
  activityType: 'planning' | 'progress' | 'report';
}

interface StudentSubmission {
  roundNumber: number;
  submittedAt: string;
  content: string;
  attachments?: string[];
  aiFeedback: string;
  supervisorFeedback: string;
  status: 'submitted' | 'feedback-sent' | 'pending';
  isCurrent: boolean;
}

interface Student {
  id: string;
  name: string;
  studentId: string;
  avatar: string;
  submissions: StudentSubmission[];
  currentRound: number;
}

export function SupervisorSessionManagement({ 
  onBack, 
  sessionNumber, 
  sessionTitle,
  activityType 
}: SupervisorSessionManagementProps) {
  // Mock student data
  const [students] = useState<Student[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      studentId: 'S12345678',
      avatar: 'SJ',
      currentRound: 3,
      submissions: [
        {
          roundNumber: 1,
          submittedAt: '2026-01-05 14:30',
          content: 'Initial project scope: Developing an AI-powered energy optimization system for smart buildings. The system will analyze real-time energy consumption data and provide automated recommendations to reduce waste. Target reduction: 25% energy savings.',
          attachments: ['project-scope-v1.pdf', 'initial-timeline.xlsx'],
          aiFeedback: 'Good start on defining the project scope. The 25% energy savings target is ambitious and measurable. Consider adding more specific details about the data sources you\'ll use and the types of buildings you\'re targeting. Also, think about potential challenges in data collection and privacy concerns.',
          supervisorFeedback: 'Excellent initial scope, Sarah. I agree with the AI feedback - please expand on your data sources in the next round. Also consider adding a risk assessment section.',
          status: 'feedback-sent',
          isCurrent: false
        },
        {
          roundNumber: 2,
          submittedAt: '2026-01-08 10:15',
          content: 'Updated scope with data sources: IoT sensors (temperature, occupancy, lighting), building management systems (HVAC, energy meters), weather APIs. Target buildings: commercial offices 500-2000 sqm. Added privacy section: all data anonymized, GDPR compliant. Risk assessment: sensor reliability, data quality, API availability.',
          attachments: ['project-scope-v2.pdf', 'risk-assessment.pdf', 'data-flow-diagram.png'],
          aiFeedback: 'Excellent improvements! You\'ve addressed the previous feedback well. The data sources are clearly defined, and the privacy considerations show good understanding. Your risk assessment is solid. For the next iteration, consider adding contingency plans for each identified risk and defining your success metrics more precisely.',
          supervisorFeedback: 'Much better! Your risk assessment is thorough. For Round 3, please add specific KPIs and how you\'ll measure them. Also include a preliminary architecture diagram.',
          status: 'feedback-sent',
          isCurrent: false
        },
        {
          roundNumber: 3,
          submittedAt: '2026-01-10 16:45',
          content: 'Final planning document includes: KPIs (energy reduction %, cost savings, system uptime 99.5%, response time <2s), detailed architecture (microservices: data ingestion, ML processing, recommendation engine, dashboard), technology stack (Python/FastAPI, TensorFlow, PostgreSQL, React), timeline with milestones, contingency plans for each risk (backup sensors, data validation pipelines, fallback APIs).',
          attachments: ['final-project-plan.pdf', 'architecture-diagram.png', 'kpi-dashboard-mockup.pdf', 'timeline-gantt.xlsx'],
          aiFeedback: 'Outstanding final planning document! Your KPIs are SMART (Specific, Measurable, Achievable, Relevant, Time-bound). The microservices architecture is well-designed and scalable. The technology stack is appropriate for the project requirements. Your contingency plans demonstrate excellent risk management. Suggestions: Consider adding a section on testing strategy and deployment plan. Also, think about how you\'ll handle model versioning and A/B testing for your ML recommendations.',
          supervisorFeedback: '',
          status: 'submitted',
          isCurrent: true
        }
      ]
    },
    {
      id: '2',
      name: 'Michael Chen',
      studentId: 'S12345679',
      avatar: 'MC',
      currentRound: 2,
      submissions: [
        {
          roundNumber: 1,
          submittedAt: '2026-01-06 09:20',
          content: 'Project planning: Building a machine learning model to predict energy consumption patterns in residential buildings. Will use historical data from smart meters and weather information.',
          attachments: ['initial-plan.pdf'],
          aiFeedback: 'Good foundation for your project. The prediction approach is sound. However, you need to be more specific about: 1) What type of ML model you\'ll use, 2) How much historical data you have access to, 3) What your prediction timeline is (hourly, daily, weekly?), and 4) How you\'ll validate your model\'s accuracy.',
          supervisorFeedback: 'Michael, this is a good starting point but needs more detail. Please address all points from the AI feedback and also add information about your data collection methodology.',
          status: 'feedback-sent',
          isCurrent: false
        },
        {
          roundNumber: 2,
          submittedAt: '2026-01-09 14:55',
          content: 'Updated plan with details: Using LSTM neural network for time-series prediction. Have access to 2 years of hourly smart meter data from 500 homes. Predicting hourly consumption for next 24-48 hours. Validation: 80/20 train/test split, MAPE and RMSE metrics. Data collection: anonymized dataset from utility company, includes weather data correlation.',
          attachments: ['detailed-plan-v2.pdf', 'data-sample.csv', 'model-architecture.png'],
          aiFeedback: 'Significant improvement! Your choice of LSTM is appropriate for time-series data. The dataset size (2 years, 500 homes) should be sufficient. Good validation approach with MAPE and RMSE. Consider: 1) How will you handle missing data and outliers? 2) Feature engineering - what additional features might improve predictions? 3) Real-time prediction requirements - latency constraints? 4) How will seasonal variations be handled?',
          supervisorFeedback: '',
          status: 'submitted',
          isCurrent: true
        }
      ]
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      studentId: 'S12345680',
      avatar: 'ER',
      currentRound: 1,
      submissions: [
        {
          roundNumber: 1,
          submittedAt: '2026-01-10 11:30',
          content: 'Project idea: Creating a dashboard for energy monitoring in university buildings. The dashboard will show real-time energy usage, historical trends, and comparisons between buildings. Target users: facility managers and sustainability team.',
          attachments: ['concept-doc.pdf', 'wireframes.pdf'],
          aiFeedback: 'Solid project concept with clear user focus. The dashboard approach is practical and valuable. To strengthen your plan: 1) Define specific metrics you\'ll display (kWh, costs, carbon emissions?), 2) What data refresh rate do you need (real-time, hourly, daily?), 3) What specific insights or recommendations will the dashboard provide beyond just displaying data? 4) How will you make it actionable for facility managers?',
          supervisorFeedback: '',
          status: 'submitted',
          isCurrent: true
        }
      ]
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState<Student>(students[0]);
  const [supervisorFeedbacks, setSupervisorFeedbacks] = useState<{[key: string]: string}>({});
  const [sendingFeedback, setSendingFeedback] = useState<number | null>(null);

  const activityTitles = {
    planning: 'Session Planning',
    progress: 'Session Progress Update',
    report: 'Session Report'
  };

  const handleSupervisorFeedbackChange = (roundNumber: number, feedback: string) => {
    setSupervisorFeedbacks({
      ...supervisorFeedbacks,
      [`${selectedStudent.id}-${roundNumber}`]: feedback
    });
  };

  const handleSendFeedback = (roundNumber: number) => {
    setSendingFeedback(roundNumber);
    
    // Simulate API call
    setTimeout(() => {
      // In real app: POST /api/supervisor/feedback
      // Body: { studentId, sessionNumber, activityType, roundNumber, feedback }
      
      setSendingFeedback(null);
      
      // Clear the feedback text
      const newFeedbacks = { ...supervisorFeedbacks };
      delete newFeedbacks[`${selectedStudent.id}-${roundNumber}`];
      setSupervisorFeedbacks(newFeedbacks);
      
      // Update student submission status (in real app, this would come from backend)
      const updatedStudents = students.map(s => {
        if (s.id === selectedStudent.id) {
          const updatedSubmissions = s.submissions.map(sub => {
            if (sub.roundNumber === roundNumber) {
              return {
                ...sub,
                supervisorFeedback: supervisorFeedbacks[`${selectedStudent.id}-${roundNumber}`] || '',
                status: 'feedback-sent' as const
              };
            }
            return sub;
          });
          return { ...s, submissions: updatedSubmissions };
        }
        return s;
      });
      
      setSelectedStudent(updatedStudents.find(s => s.id === selectedStudent.id)!);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Session {sessionNumber}: {sessionTitle}</h1>
              <p className="text-sm text-gray-600">{activityTitles[activityType]} - Supervisor View</p>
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
      <div className="flex-1 flex max-w-[1600px] mx-auto w-full">
        {/* Left Sidebar - Student List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-gray-600" />
              <h2 className="text-gray-900">Students</h2>
            </div>
            <p className="text-sm text-gray-600">{students.length} students in this project</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            {students.map((student) => {
              const hasCurrentSubmission = student.submissions.some(s => s.isCurrent);
              const currentSubmission = student.submissions.find(s => s.isCurrent);
              const needsFeedback = currentSubmission && currentSubmission.supervisorFeedback === '';

              return (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={`w-full p-4 border-b border-gray-200 text-left hover:bg-gray-50 transition-colors ${
                    selectedStudent.id === student.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {student.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-gray-900 font-medium truncate">{student.name}</h3>
                      <p className="text-sm text-gray-600">{student.studentId}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-gray-500">Round {student.currentRound}</span>
                        {needsFeedback && (
                          <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                            <AlertCircle className="w-3 h-3" />
                            Needs feedback
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content - Student Submissions */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Student Header */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                  {selectedStudent.avatar}
                </div>
                <div className="flex-1">
                  <h2 className="text-gray-900 text-xl">{selectedStudent.name}</h2>
                  <p className="text-gray-600">{selectedStudent.studentId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Submissions</p>
                  <p className="text-2xl font-semibold text-gray-900">{selectedStudent.submissions.length}</p>
                </div>
              </div>
            </div>

            {/* Submissions by Round */}
            <div className="space-y-6">
              {selectedStudent.submissions.map((submission) => {
                const feedbackKey = `${selectedStudent.id}-${submission.roundNumber}`;
                const currentFeedback = supervisorFeedbacks[feedbackKey] || submission.supervisorFeedback;

                return (
                  <div
                    key={submission.roundNumber}
                    className={`bg-white border-2 rounded-lg overflow-hidden ${
                      submission.isCurrent ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    {/* Round Header */}
                    <div className={`px-6 py-4 flex items-center justify-between ${
                      submission.isCurrent ? 'bg-blue-50' : 'bg-gray-50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          submission.isCurrent ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-700'
                        }`}>
                          R{submission.roundNumber}
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-medium">Round {submission.roundNumber}</h3>
                          <p className="text-sm text-gray-600">Submitted: {submission.submittedAt}</p>
                        </div>
                      </div>
                      {submission.isCurrent && (
                        <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                          Current Round
                        </span>
                      )}
                      {submission.status === 'feedback-sent' && (
                        <span className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">
                          <CheckCircle className="w-4 h-4" />
                          Feedback Sent
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-6">
                      {/* Student Submission */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-5 h-5 text-gray-600" />
                          <h4 className="text-gray-900 font-medium">Student Submission</h4>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-gray-700 leading-relaxed">{submission.content}</p>
                          {submission.attachments && submission.attachments.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <p className="text-sm text-gray-600 mb-2">Attachments:</p>
                              <div className="flex flex-wrap gap-2">
                                {submission.attachments.map((file, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded text-sm text-gray-700"
                                  >
                                    <FileText className="w-3 h-3" />
                                    {file}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* AI Feedback */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-5 h-5 text-purple-600" />
                          <h4 className="text-gray-900 font-medium">AI-Generated Feedback</h4>
                        </div>
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                          <p className="text-gray-700 leading-relaxed">{submission.aiFeedback}</p>
                        </div>
                      </div>

                      {/* Supervisor Feedback */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <GraduationCap className="w-5 h-5 text-blue-600" />
                          <h4 className="text-gray-900 font-medium">Supervisor Feedback</h4>
                        </div>
                        
                        {submission.isCurrent ? (
                          // Current round - editable
                          <div className="space-y-3">
                            <textarea
                              value={currentFeedback}
                              onChange={(e) => handleSupervisorFeedbackChange(submission.roundNumber, e.target.value)}
                              placeholder="Provide your feedback to the student..."
                              className="w-full min-h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
                            />
                            <button
                              onClick={() => handleSendFeedback(submission.roundNumber)}
                              disabled={!currentFeedback.trim() || sendingFeedback === submission.roundNumber}
                              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                                !currentFeedback.trim()
                                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                  : sendingFeedback === submission.roundNumber
                                  ? 'bg-blue-400 text-white cursor-wait'
                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                              }`}
                            >
                              {sendingFeedback === submission.roundNumber ? (
                                <>
                                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>Sending...</span>
                                </>
                              ) : (
                                <>
                                  <Send className="w-5 h-5" />
                                  <span>Send Feedback to Student</span>
                                </>
                              )}
                            </button>
                          </div>
                        ) : (
                          // Previous rounds - read only
                          submission.supervisorFeedback ? (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                              <p className="text-gray-700 leading-relaxed">{submission.supervisorFeedback}</p>
                            </div>
                          ) : (
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center text-gray-500 italic">
                              No supervisor feedback provided for this round
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedStudent.submissions.length === 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-gray-900 mb-2">No Submissions Yet</h3>
                <p className="text-gray-600">This student hasn't submitted any work for this activity.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
