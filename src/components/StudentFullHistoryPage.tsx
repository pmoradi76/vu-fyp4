import { GraduationCap, ArrowLeft, User, CheckCircle, Clock, AlertCircle, Sparkles, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useMemo } from 'react';

interface StudentFullHistoryPageProps {
  studentId: string;
  onBack: () => void;
}

interface ActivitySubmission {
  activityName: string;
  rounds: {
    round: number;
    submittedDate: string;
    submission: string;
    files: string[];
    aiFeedback: string;
    supervisorFeedback?: string;
    status: 'Pending' | 'Revision Required' | 'Feedback Complete';
  }[];
}

interface SessionRecord {
  sessionId: number;
  sessionTitle: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  activities: ActivitySubmission[];
}

export function StudentFullHistoryPage({ studentId, onBack }: StudentFullHistoryPageProps) {
  const [expandedSessions, setExpandedSessions] = useState<Record<number, boolean>>({ 1: true });
  const [expandedActivities, setExpandedActivities] = useState<Record<string, boolean>>({});

  // Mock data for Ali Rezaei
  const studentName = 'Ali Rezaei';
  const studentEmail = 'ali.rezaei@student.vu.edu.au';
  const projectTitle = 'AI-Based Energy Optimisation System';

  const sessions: SessionRecord[] = [
    {
      sessionId: 1,
      sessionTitle: 'Introduction & Planning',
      status: 'Completed',
      activities: [
        {
          activityName: 'Session Planning',
          rounds: [
            {
              round: 1,
              submittedDate: '8 Mar 2025',
              submission: 'I plan to focus on understanding the project requirements and conducting initial research on energy optimization techniques.',
              files: ['research_plan.pdf'],
              aiFeedback: 'Good start. Please add more specific details about ML algorithms, timeline breakdown, and risk assessment.',
              supervisorFeedback: 'I agree with the AI feedback. Please research LSTM networks specifically for time-series energy data.',
              status: 'Revision Required'
            },
            {
              round: 2,
              submittedDate: '10 Mar 2025',
              submission: 'Updated with LSTM and Random Forest algorithms. Timeline: Week 1-2 literature review, Week 3 data preprocessing, Week 4 model development. Risk assessment included.',
              files: ['research_plan_v2.pdf', 'timeline.xlsx'],
              aiFeedback: 'Excellent improvement! Your revised plan addresses all previous concerns.',
              supervisorFeedback: 'Great work Ali! This is exactly what I was looking for. You can proceed to the next phase.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Progress Update',
          rounds: [
            {
              round: 1,
              submittedDate: '15 Mar 2025',
              submission: 'Progress: Completed literature review and selected three datasets. Working on data preprocessing.',
              files: ['progress_report.pdf'],
              aiFeedback: 'Great progress! Your work is on track.',
              supervisorFeedback: 'Excellent progress. Keep up the good work!',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Report',
          rounds: [
            {
              round: 1,
              submittedDate: '22 Mar 2025',
              submission: 'Accomplished: Set up development environment, built data pipeline, created ML model architecture with 78% accuracy.',
              files: ['session_reflection.pdf'],
              aiFeedback: 'Good reflection. Please strengthen the connection to broader project goals.',
              supervisorFeedback: 'Consider how your work this session sets up the next phase.',
              status: 'Revision Required'
            },
            {
              round: 2,
              submittedDate: '24 Mar 2025',
              submission: 'Updated reflection with connections to Milestone 1, team contributions, and project-level insights about data quality.',
              files: ['session_reflection_final.pdf', 'integration_guide.pdf'],
              aiFeedback: 'Excellent work! Shows thorough reflection and appropriate connections to project objectives.',
              supervisorFeedback: 'Outstanding improvement. Well done!',
              status: 'Feedback Complete'
            }
          ]
        }
      ]
    },
    {
      sessionId: 2,
      sessionTitle: 'Requirements Analysis',
      status: 'Completed',
      activities: [
        {
          activityName: 'Session Planning',
          rounds: [
            {
              round: 1,
              submittedDate: '28 Mar 2025',
              submission: 'Planning to gather stakeholder requirements and document functional specifications for the energy optimization system.',
              files: ['requirements_plan.pdf'],
              aiFeedback: 'Clear plan. Consider stakeholder interview techniques.',
              supervisorFeedback: 'Good approach. Make sure to prioritize requirements based on project constraints.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Progress Update',
          rounds: [
            {
              round: 1,
              submittedDate: '1 Apr 2025',
              submission: 'Conducted 5 stakeholder interviews. Identified 23 functional requirements and 12 non-functional requirements.',
              files: ['interview_notes.pdf', 'requirements_matrix.xlsx'],
              aiFeedback: 'Excellent quantitative progress metrics.',
              supervisorFeedback: 'Great work documenting requirements systematically.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Report',
          rounds: [
            {
              round: 1,
              submittedDate: '5 Apr 2025',
              submission: 'Completed comprehensive requirements documentation. Identified key constraints and prioritized features.',
              files: ['requirements_final.pdf'],
              aiFeedback: 'Thorough documentation. Well-structured and complete.',
              supervisorFeedback: 'Excellent requirements analysis. This will serve as a strong foundation.',
              status: 'Feedback Complete'
            }
          ]
        }
      ]
    },
    {
      sessionId: 3,
      sessionTitle: 'Assessment 1',
      status: 'Completed',
      activities: [
        {
          activityName: 'Session Planning',
          rounds: [
            {
              round: 1,
              submittedDate: '10 Apr 2025',
              submission: 'Planning Assessment 1 submission including project proposal and requirements documentation.',
              files: ['assessment_plan.pdf'],
              aiFeedback: 'Clear submission plan.',
              supervisorFeedback: 'Make sure all rubric criteria are addressed.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Progress Update',
          rounds: [
            {
              round: 1,
              submittedDate: '12 Apr 2025',
              submission: 'Assessment 1 submitted on time. All deliverables complete.',
              files: ['assessment1_submission.pdf'],
              aiFeedback: 'Well done completing on schedule.',
              supervisorFeedback: 'Excellent work. Looking forward to reviewing your submission.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Report',
          rounds: [
            {
              round: 1,
              submittedDate: '14 Apr 2025',
              submission: 'Received grade: 82/100. Feedback noted strong requirements analysis.',
              files: ['assessment_reflection.pdf'],
              aiFeedback: 'Good reflection on assessment feedback.',
              supervisorFeedback: 'Strong performance. Address the feedback points in your next phase.',
              status: 'Feedback Complete'
            }
          ]
        }
      ]
    },
    {
      sessionId: 4,
      sessionTitle: 'Design Phase',
      status: 'Completed',
      activities: [
        {
          activityName: 'Session Planning',
          rounds: [
            {
              round: 1,
              submittedDate: '18 Apr 2025',
              submission: 'Planning system architecture design including ML pipeline, API structure, and database schema.',
              files: ['design_plan.pdf'],
              aiFeedback: 'Comprehensive design planning.',
              supervisorFeedback: 'Good architectural thinking. Consider scalability from the start.',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Progress Update',
          rounds: [
            {
              round: 1,
              submittedDate: '22 Apr 2025',
              submission: 'Completed architecture diagrams and database design. Validated scalability for 50K+ smart meters.',
              files: ['architecture_diagrams.pdf', 'db_schema.sql'],
              aiFeedback: 'Excellent technical depth and scalability consideration.',
              supervisorFeedback: 'Very impressed with the scalability analysis. Well done!',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          activityName: 'Session Report',
          rounds: [
            {
              round: 1,
              submittedDate: '26 Apr 2025',
              submission: 'Design phase complete. Architecture validated with prototype testing. Ready for implementation.',
              files: ['design_final.pdf', 'prototype_results.pdf'],
              aiFeedback: 'Outstanding design work with validation.',
              supervisorFeedback: 'Excellent! Your design is well-thought-out and validated. Proceed with confidence.',
              status: 'Feedback Complete'
            }
          ]
        }
      ]
    },
    {
      sessionId: 5,
      sessionTitle: 'Implementation',
      status: 'In Progress',
      activities: [
        {
          activityName: 'Session Planning',
          rounds: [
            {
              round: 1,
              submittedDate: '1 May 2025',
              submission: 'Planning to implement core ML pipeline and API endpoints this session.',
              files: ['implementation_plan.pdf'],
              aiFeedback: 'Clear implementation roadmap.',
              status: 'Pending'
            }
          ]
        }
      ]
    },
    {
      sessionId: 6,
      sessionTitle: 'Testing',
      status: 'Not Started',
      activities: []
    },
    {
      sessionId: 7,
      sessionTitle: 'Refinement',
      status: 'Not Started',
      activities: []
    },
    {
      sessionId: 8,
      sessionTitle: 'Assessment 2',
      status: 'Not Started',
      activities: []
    },
    {
      sessionId: 9,
      sessionTitle: 'Integration',
      status: 'Not Started',
      activities: []
    },
    {
      sessionId: 10,
      sessionTitle: 'Final Improvements',
      status: 'Not Started',
      activities: []
    },
    {
      sessionId: 11,
      sessionTitle: 'Final Assessment',
      status: 'Not Started',
      activities: []
    }
  ];

  const toggleSession = (sessionId: number) => {
    setExpandedSessions(prev => ({
      ...prev,
      [sessionId]: !prev[sessionId]
    }));
  };

  const toggleActivity = (key: string) => {
    setExpandedActivities(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getSessionStatusBadge = (status: SessionRecord['status']) => {
    switch (status) {
      case 'Completed':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs">
            <CheckCircle className="w-3 h-3" />
            <span>Completed</span>
          </div>
        );
      case 'In Progress':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs">
            <Clock className="w-3 h-3" />
            <span>In Progress</span>
          </div>
        );
      case 'Not Started':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-700 border border-gray-200 rounded-full text-xs">
            <AlertCircle className="w-3 h-3" />
            <span>Not Started</span>
          </div>
        );
    }
  };

  const getSubmissionStatusBadge = (status: 'Pending' | 'Revision Required' | 'Feedback Complete') => {
    switch (status) {
      case 'Feedback Complete':
        return <span className="text-xs text-green-700">✓ Complete</span>;
      case 'Revision Required':
        return <span className="text-xs text-yellow-700">⟳ Revised</span>;
      case 'Pending':
        return <span className="text-xs text-blue-700">⋯ Pending</span>;
    }
  };

  const completedSessions = sessions.filter(s => s.status === 'Completed').length;
  const totalActivities = sessions.reduce((sum, s) => sum + s.activities.length, 0);
  const totalSubmissions = sessions.reduce((sum, s) => 
    sum + s.activities.reduce((actSum, a) => actSum + a.rounds.length, 0), 0
  );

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
            <span>Back to All Students</span>
          </button>
        </div>
      </header>

      {/* Student Info Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-gray-900 mb-1">{studentName}</h2>
                <p className="text-sm text-gray-600 mb-1">{studentId} • {studentEmail}</p>
                <p className="text-sm text-gray-700">{projectTitle}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Sessions Completed</p>
              <p className="text-2xl text-gray-900">{completedSessions}/11</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Activities Completed</p>
              <p className="text-2xl text-gray-900">{totalActivities}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Total Submissions</p>
              <p className="text-2xl text-gray-900">{totalSubmissions}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Overall Status</p>
              <p className="text-lg text-green-700">On Track</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Session Timeline */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="space-y-4">
          {sessions.map((session) => (
            <div key={session.sessionId} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Session Header */}
              <button
                onClick={() => toggleSession(session.sessionId)}
                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    session.status === 'Completed' ? 'bg-green-100' :
                    session.status === 'In Progress' ? 'bg-blue-100' :
                    'bg-gray-100'
                  }`}>
                    <span className={`${
                      session.status === 'Completed' ? 'text-green-700' :
                      session.status === 'In Progress' ? 'text-blue-700' :
                      'text-gray-700'
                    }`}>
                      {session.sessionId}
                    </span>
                  </div>
                  <div className="text-left">
                    <h3 className="text-gray-900">Session {session.sessionId}: {session.sessionTitle}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {session.activities.length} {session.activities.length === 1 ? 'activity' : 'activities'} • {' '}
                      {session.activities.reduce((sum, a) => sum + a.rounds.length, 0)} submissions
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getSessionStatusBadge(session.status)}
                  {(expandedSessions[session.sessionId] === undefined || expandedSessions[session.sessionId]) ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </div>
              </button>

              {/* Session Content */}
              {/* Always show if has activities - expandedSessions just controls the icon */}
              {(expandedSessions[session.sessionId] === undefined || expandedSessions[session.sessionId]) && session.activities.length > 0 && (
                <div className="border-t border-gray-200 bg-gray-50 p-6">
                  <div className="space-y-4">
                    {session.activities.map((activity, actIndex) => {
                      const activityKey = `${session.sessionId}-${actIndex}`;
                      const isActivityExpanded = expandedActivities[activityKey] === undefined || expandedActivities[activityKey];
                      return (
                        <div key={actIndex} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                          {/* Activity Header */}
                          <button
                            onClick={() => toggleActivity(activityKey)}
                            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                          >
                            <div className="text-left">
                              <h4 className="text-gray-900">{activity.activityName}</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                {activity.rounds.length} {activity.rounds.length === 1 ? 'submission' : 'submissions'}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              {isActivityExpanded ? (
                                <ChevronUp className="w-4 h-4 text-gray-600" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-gray-600" />
                              )}
                            </div>
                          </button>

                          {/* Activity Submissions */}
                          {isActivityExpanded && (
                            <div className="border-t border-gray-200 p-4 bg-gray-50">
                              <div className="space-y-6">
                                {activity.rounds.map((round, roundIndex) => (
                                  <div key={roundIndex} className="bg-white border border-gray-200 rounded-lg p-4">
                                    {/* Round Header */}
                                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
                                      <div>
                                        <p className="text-gray-900">Round {round.round}</p>
                                        <p className="text-sm text-gray-600">{round.submittedDate}</p>
                                      </div>
                                      {getSubmissionStatusBadge(round.status)}
                                    </div>

                                    {/* Submission */}
                                    <div className="mb-4">
                                      <p className="text-sm text-gray-600 mb-2">Submission:</p>
                                      <p className="text-sm text-gray-800 leading-relaxed">{round.submission}</p>
                                    </div>

                                    {/* Files */}
                                    {round.files.length > 0 && (
                                      <div className="mb-4">
                                        <p className="text-sm text-gray-600 mb-2">Files:</p>
                                        <div className="flex flex-wrap gap-2">
                                          {round.files.map((file, fIndex) => (
                                            <div key={fIndex} className="flex items-center gap-1 px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs">
                                              <FileText className="w-3 h-3 text-gray-500" />
                                              <span className="text-gray-700">{file}</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}

                                    {/* AI Feedback */}
                                    <div className="mb-3">
                                      <div className="flex items-center gap-2 mb-2">
                                        <Sparkles className="w-3 h-3 text-blue-600" />
                                        <p className="text-sm text-gray-700">AI Feedback:</p>
                                      </div>
                                      <div className="bg-blue-50 border border-blue-200 rounded p-3">
                                        <p className="text-sm text-blue-900">{round.aiFeedback}</p>
                                      </div>
                                    </div>

                                    {/* Supervisor Feedback */}
                                    {round.supervisorFeedback && (
                                      <div>
                                        <div className="flex items-center gap-2 mb-2">
                                          <User className="w-3 h-3 text-purple-600" />
                                          <p className="text-sm text-gray-700">Supervisor Feedback:</p>
                                        </div>
                                        <div className="bg-purple-50 border border-purple-200 rounded p-3">
                                          <p className="text-sm text-purple-900">{round.supervisorFeedback}</p>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {expandedSessions[session.sessionId] && session.activities.length === 0 && (
                <div className="border-t border-gray-200 p-6 text-center">
                  <p className="text-sm text-gray-500">No activities submitted yet</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}