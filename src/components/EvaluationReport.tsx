import { GraduationCap, ArrowLeft, Award, CheckCircle, User, Users, FileText, TrendingUp, MessageSquare } from 'lucide-react';

interface EvaluationReportProps {
  sessionId: number;
  onBack: () => void;
}

interface ActivityEvaluation {
  activityName: string;
  grade: string;
  maxGrade: string;
  strengths: string[];
  improvements: string[];
  comments: string;
}

interface GroupEvaluation {
  criteria: string;
  grade: string;
  maxGrade: string;
  comments: string;
}

interface SessionEvaluation {
  sessionName: string;
  overallGrade: string;
  maxGrade: string;
  evaluationDate: string;
  supervisor: string;
  individualActivities: ActivityEvaluation[];
  groupActivities: GroupEvaluation[];
  overallComments: string;
  strengths: string[];
  areasForImprovement: string[];
}

const evaluationData: Record<number, SessionEvaluation> = {
  1: {
    sessionName: 'Session 1 – Project Initiation',
    overallGrade: '87',
    maxGrade: '100',
    evaluationDate: '25 March 2025',
    supervisor: 'Dr Jane Smith',
    individualActivities: [
      {
        activityName: 'Session Start',
        grade: '85',
        maxGrade: '100',
        strengths: [
          'Excellent technical justification with relevant industry references',
          'Clear use case scenarios demonstrating practical application',
          'Well-structured timeline with realistic estimates',
          'Strong responsiveness to feedback through multiple iterations'
        ],
        improvements: [
          'Initial submission lacked sufficient depth in architectural reasoning',
          'Could have included more quantitative performance metrics earlier'
        ],
        comments: 'Your planning document shows professional-level thinking and thorough preparation. The iterative improvements demonstrated excellent learning and adaptation. Your use of specific technical examples (e.g., TensorFlow performance metrics, Django scalability) adds credibility to your design decisions.'
      },
      {
        activityName: 'Session Mid-Point',
        grade: '88',
        maxGrade: '100',
        strengths: [
          'Comprehensive progress tracking with quantitative metrics',
          'Excellent documentation of attempted solutions for blockers',
          'Clear dependency mapping and critical path analysis',
          'Transparent communication about challenges and timeline risks'
        ],
        improvements: [
          'Initial progress report lacked specific completion percentages',
          'Could have identified blockers earlier in the development process'
        ],
        comments: 'Outstanding progress reporting. Your detailed breakdown of tasks with completion metrics and timeline dependencies demonstrates strong project management skills. The blocker analysis showing what you tried and why it failed is exactly the level of reflection expected at this stage.'
      },
      {
        activityName: 'Session End',
        grade: '89',
        maxGrade: '100',
        strengths: [
          'Excellent connection between individual work and project objectives',
          'Strong systems thinking linking contributions to team deliverables',
          'Insightful project-level recommendations based on experience',
          'Professional reflection on challenges and lessons learned'
        ],
        improvements: [
          'Initial reflection was too focused on individual tasks without broader context',
          'Could have included more specific metrics on project impact'
        ],
        comments: 'Your final reflection demonstrates mature understanding of collaborative project work. The insight about allocating dedicated time for data validation is valuable and shows you\'re thinking beyond your immediate tasks to benefit the entire team. The connection to Milestone 1 completion clearly shows how your work enables others.'
      }
    ],
    groupActivities: [
      {
        criteria: 'Team Collaboration',
        grade: '90',
        maxGrade: '100',
        comments: 'Excellent collaboration with team members. Your data pipeline documentation enabled Alex and Maria to proceed with their modules without delays. Regular communication in team channels and proactive sharing of integration guides demonstrated strong teamwork.'
      },
      {
        criteria: 'Communication',
        grade: '85',
        maxGrade: '100',
        comments: 'Good communication throughout the session. You effectively articulated technical challenges and sought help when needed. Could improve by sharing progress updates more frequently in team meetings.'
      },
      {
        criteria: 'Knowledge Sharing',
        grade: '88',
        maxGrade: '100',
        comments: 'Strong knowledge sharing evidenced by the comprehensive integration guide and API documentation you created. Your willingness to explain technical decisions helps the entire team understand the system architecture.'
      }
    ],
    overallComments: 'Excellent work throughout Session 1. You demonstrated strong technical skills, professional communication, and a growth mindset through your responsiveness to feedback. Your contributions have established a solid foundation for the project, and your systems thinking will be valuable as the project becomes more complex. The iterative improvement in your submissions shows exactly the kind of academic and professional development we aim for in this course. Keep up this standard of work.',
    strengths: [
      'Strong technical foundation with appropriate technology choices',
      'Excellent responsiveness to feedback and willingness to iterate',
      'Professional-level documentation and communication',
      'Systems thinking connecting individual work to team objectives',
      'Proactive problem-solving with documented solution attempts'
    ],
    areasForImprovement: [
      'Include quantitative metrics and performance considerations from the start',
      'Anticipate potential blockers earlier in the planning phase',
      'Increase frequency of progress updates to the team',
      'Consider edge cases and constraints in initial designs'
    ]
  }
};

export function EvaluationReport({ sessionId, onBack }: EvaluationReportProps) {
  const evaluation = evaluationData[sessionId];

  if (!evaluation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Evaluation not available for this session.</p>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const overallPercentage = (parseInt(evaluation.overallGrade) / parseInt(evaluation.maxGrade)) * 100;
  const getGradeColor = (percentage: number) => {
    if (percentage >= 85) return 'text-green-700';
    if (percentage >= 70) return 'text-blue-700';
    if (percentage >= 60) return 'text-yellow-700';
    return 'text-red-700';
  };

  const getGradeBg = (percentage: number) => {
    if (percentage >= 85) return 'bg-green-50 border-green-200';
    if (percentage >= 70) return 'bg-blue-50 border-blue-200';
    if (percentage >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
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
            <span>Back to Session</span>
          </button>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-3">
            <Award className="w-8 h-8 text-blue-600" />
            <h2 className="text-gray-900">Evaluation Report</h2>
          </div>
          <p className="text-gray-600">{evaluation.sessionName}</p>
          <div className="mt-4 flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Supervisor: {evaluation.supervisor}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>Evaluated on {evaluation.evaluationDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        <div className="space-y-6">
          {/* Overall Grade Card */}
          <div className={`border rounded-lg p-6 ${getGradeBg(overallPercentage)}`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-900 mb-2">Overall Session Grade</h3>
                <p className="text-sm text-gray-600">Based on individual and group activities</p>
              </div>
              <div className="text-right">
                <div className={`text-4xl ${getGradeColor(overallPercentage)}`}>
                  {evaluation.overallGrade}/{evaluation.maxGrade}
                </div>
                <p className="text-sm text-gray-600 mt-1">{overallPercentage.toFixed(0)}%</p>
              </div>
            </div>
          </div>

          {/* Individual Activities Evaluation */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Individual Activities</h3>
            </div>

            <div className="space-y-6">
              {evaluation.individualActivities.map((activity, index) => {
                const activityPercentage = (parseInt(activity.grade) / parseInt(activity.maxGrade)) * 100;
                return (
                  <div key={index} className="border border-gray-200 rounded-lg p-5">
                    {/* Activity Header */}
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-gray-900">{activity.activityName}</h4>
                      <div className={`px-4 py-2 rounded-lg border ${getGradeBg(activityPercentage)}`}>
                        <span className={`text-lg ${getGradeColor(activityPercentage)}`}>
                          {activity.grade}/{activity.maxGrade}
                        </span>
                      </div>
                    </div>

                    {/* Strengths */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-900">Strengths</span>
                      </div>
                      <ul className="ml-6 space-y-1">
                        {activity.strengths.map((strength, idx) => (
                          <li key={idx} className="text-sm text-gray-700 list-disc">{strength}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Areas for Improvement */}
                    {activity.improvements.length > 0 && (
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          <span className="text-sm text-gray-900">Areas for Improvement</span>
                        </div>
                        <ul className="ml-6 space-y-1">
                          {activity.improvements.map((improvement, idx) => (
                            <li key={idx} className="text-sm text-gray-700 list-disc">{improvement}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Comments */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-900 mb-1">Supervisor Comments</p>
                          <p className="text-sm text-gray-700">{activity.comments}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Group Activities Evaluation */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <Users className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Group Activities</h3>
            </div>

            <div className="space-y-4">
              {evaluation.groupActivities.map((group, index) => {
                const groupPercentage = (parseInt(group.grade) / parseInt(group.maxGrade)) * 100;
                return (
                  <div key={index} className="border border-gray-200 rounded-lg p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-gray-900">{group.criteria}</h4>
                      <div className={`px-4 py-2 rounded-lg border ${getGradeBg(groupPercentage)}`}>
                        <span className={`text-lg ${getGradeColor(groupPercentage)}`}>
                          {group.grade}/{group.maxGrade}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{group.comments}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overall Summary */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-gray-900 mb-4">Overall Evaluation Summary</h3>
            
            {/* Overall Comments */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
              <p className="text-gray-700 leading-relaxed">{evaluation.overallComments}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Key Strengths */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h4 className="text-gray-900">Key Strengths</h4>
                </div>
                <ul className="space-y-2">
                  {evaluation.strengths.map((strength, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span className="text-sm text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Areas for Development */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h4 className="text-gray-900">Areas for Development</h4>
                </div>
                <ul className="space-y-2">
                  {evaluation.areasForImprovement.map((area, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span className="text-sm text-gray-700">{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 text-center">
              This evaluation has been reviewed and approved by {evaluation.supervisor}. If you have any questions about your assessment, please contact your supervisor during office hours.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
