import { GraduationCap, ArrowLeft, CheckCircle, AlertCircle, FileText, Calendar, User, Sparkles, Clock } from 'lucide-react';

interface SessionHistoryProps {
  sessionId: number;
  onBack: () => void;
}

interface SubmissionRecord {
  round: number;
  submittedDate: string;
  submittedTime: string;
  activityTitle: string;
  submission: string;
  files: string[];
  aiFeedback: {
    status: 'Revision Required' | 'Feedback Complete';
    whatWell: string;
    areasToImprove?: string;
    requiredActions?: string;
  };
  supervisorFeedback?: string;
}

export function SessionHistory({ sessionId, onBack }: SessionHistoryProps) {
  // Mock data for Session 1 complete history
  const sessionHistory: SubmissionRecord[] = [
    // Session Planning Activity
    {
      round: 1,
      submittedDate: '8 March 2025',
      submittedTime: '14:23',
      activityTitle: 'Session Planning',
      submission: 'I plan to focus on understanding the project requirements and setting up the initial development environment. My main tasks include:\\n\\n1. Reviewing the AI-Driven Energy Optimization System specifications\\n2. Setting up the development tools and frameworks\\n3. Creating a preliminary project timeline\\n4. Identifying key technical challenges',
      files: ['Project_Plan_Draft.pdf', 'Timeline_v1.xlsx'],
      aiFeedback: {
        status: 'Revision Required',
        whatWell: "Your planned tasks are clearly described and aligned with the session objectives. You've demonstrated good understanding of the project scope and your role within the team.",
        areasToImprove: "After reviewing your submission, I've identified several areas where additional depth would strengthen your planning. First, while your tasks are well-described, I'm not seeing sufficient justification for the architectural and technical decisions you're proposing. In academic and professional contexts, design choices should be explicitly justified with reference to requirements, constraints, and established best practices.",
        requiredActions: "Please revise your submission to include: (1) A clear rationale for each major design decision; (2) References to at least two technical sources that support your chosen approach; (3) Brief mention of alternative approaches you considered."
      },
      supervisorFeedback: "Good planning approach, Ali. I agree with the AI feedback - please focus especially on adding technical justifications for your design decisions. Also, I'd recommend scheduling a brief meeting with me next week to discuss your ML algorithm choices in more detail. The LSTM approach shows promise for time-series energy data."
    },
    {
      round: 2,
      submittedDate: '10 March 2025',
      submittedTime: '16:45',
      activityTitle: 'Session Planning',
      submission: 'I plan to focus on understanding the project requirements and setting up the initial development environment. My main tasks include:\\n\\n1. Reviewing the AI-Driven Energy Optimization System specifications\\n2. Setting up the development tools and frameworks (Python 3.9+, TensorFlow 2.x, Django REST Framework)\\n3. Creating a preliminary project timeline\\n4. Identifying key technical challenges\\n\\nTechnical Justification:\\nI chose Python with TensorFlow for the ML components because of its extensive library support and industry adoption for energy analytics (reference: "Machine Learning for Energy Systems" - IEEE 2024). Django REST Framework will provide a robust API layer that scales well for IoT data ingestion.\\n\\nAlternative approaches considered:\\n- Node.js with Brain.js: Rejected due to less mature ML ecosystem\\n- Pure microservices: Too complex for initial phase',
      files: ['Project_Plan_v2.pdf', 'Timeline_v2.xlsx', 'Tech_Stack_Justification.docx'],
      aiFeedback: {
        status: 'Revision Required',
        whatWell: "Good improvement! You've added more justification for your design decisions and included relevant technical references. I can see you've put thought into addressing the previous feedback points.",
        areasToImprove: "After analyzing your updated submission, I notice that while you've included technical references, the connection between your architectural choices and real-world constraints could be strengthened. Consider including a specific scenario that demonstrates its advantages in your project context. For example, explain how your chosen stack specifically addresses scalability requirements for the energy optimization system.",
        requiredActions: "Include at least one detailed use case scenario that validates your architecture decisions. This should demonstrate how your chosen approach handles a specific challenge in the AI-driven energy optimization context."
      },
      supervisorFeedback: "Much better, Ali! Your technical justification is solid. I particularly appreciate the alternative approaches section. For your next revision, add a concrete use case scenario as the AI suggested - think about real-world scale (10,000+ smart meters). This will strengthen your argument significantly."
    },
    {
      round: 3,
      submittedDate: '12 March 2025',
      submittedTime: '11:20',
      activityTitle: 'Session Planning',
      submission: 'I plan to focus on understanding the project requirements and setting up the initial development environment. My main tasks include:\\n\\n1. Reviewing the AI-Driven Energy Optimization System specifications\\n2. Setting up the development tools and frameworks (Python 3.9+, TensorFlow 2.x, Django REST Framework)\\n3. Creating a preliminary project timeline\\n4. Identifying key technical challenges\\n\\nTechnical Justification:\\nI chose Python with TensorFlow for the ML components because of its extensive library support and industry adoption for energy analytics (reference: "Machine Learning for Energy Systems" - IEEE 2024). Django REST Framework will provide a robust API layer that scales well for IoT data ingestion.\\n\\nUse Case Validation:\\nScenario: Processing real-time data from 10,000 smart meters (updates every 5 minutes)\\n- TensorFlow can handle batch predictions on 10K data points in <2 seconds\\n- Django REST can manage 500 concurrent API requests with proper caching\\n- Celery task queue handles background ML model training without blocking API\\n\\nThis architecture supports our requirement to provide energy optimization recommendations within 5 seconds of data receipt, even during peak load (6-9 PM when all meters report simultaneously).\\n\\nPerformance metrics informed by similar deployments at GridSmart Solutions.',
      files: ['Project_Plan_Final.pdf', 'Timeline_Final.xlsx', 'Tech_Stack_Analysis.docx', 'Use_Case_Scenarios.pdf'],
      aiFeedback: {
        status: 'Feedback Complete',
        whatWell: "Excellent work! You have successfully addressed all previous feedback and demonstrated strong understanding of the requirements. Your submission shows thorough planning, clear thinking, and appropriate detail. The iterative improvements you've made demonstrate professional growth and responsiveness to feedback.",
      },
      supervisorFeedback: "Outstanding work, Ali! This is exactly what I was looking for. Your use case scenario with concrete performance metrics demonstrates excellent technical thinking. The scalability analysis shows you understand real-world constraints. Approved - you can proceed to the next activity."
    },
    // Session Progress Update Activity
    {
      round: 1,
      submittedDate: '15 March 2025',
      submittedTime: '10:15',
      activityTitle: 'Session Progress Update',
      submission: 'Progress Update:\\n\\nCompleted Tasks:\\n- Development environment is fully set up\\n- Initial data pipeline created\\n- Connected to test smart meter data source\\n\\nCurrent Work:\\n- Building the data preprocessing module\\n- Designing the ML model architecture\\n\\nBlockers:\\n- Having trouble with data format inconsistencies from different meter types\\n- Need clarification on feature engineering requirements',
      files: ['Progress_Report.pdf', 'Data_Pipeline_Code.zip'],
      aiFeedback: {
        status: 'Revision Required',
        whatWell: "You've provided a clear overview of your progress and identified specific blockers. Your honesty about challenges is appreciated and helps the team address issues early.",
        areasToImprove: "Let me provide some analytical observations about your progress report. While you've described your work qualitatively, I'm not seeing the quantitative metrics that would allow for objective progress assessment. In project management, measurability is crucial—what percentage of planned tasks are complete? How many hours have you invested versus estimated? Furthermore, regarding the blockers you've identified: I notice you've mentioned what's blocking you, but I'm not seeing detailed information about what you've tried to overcome these obstacles.",
        requiredActions: "Please update your submission with: (1) Specific completion metrics for each planned task (e.g., '60% complete', '8 hours spent of 12 estimated'); (2) For each blocker mentioned, document at least two specific solutions you've attempted; (3) A realistic assessment of whether you'll complete planned work on time."
      }
      // No supervisor feedback yet - supervisor hasn't reviewed this round
    },
    {
      round: 2,
      submittedDate: '17 March 2025',
      submittedTime: '14:30',
      activityTitle: 'Session Progress Update',
      submission: 'Progress Update:\\n\\nCompleted Tasks (with metrics):\\n- Development environment setup: 100% complete (4 hours spent / 4 estimated)\\n- Initial data pipeline created: 100% complete (6 hours / 6 estimated)\\n- Connected to test smart meter data source: 100% complete (3 hours / 4 estimated)\\n\\nCurrent Work:\\n- Building data preprocessing module: 65% complete (10 hours / 12 estimated)\\n- Designing ML model architecture: 40% complete (8 hours / 15 estimated)\\n\\nBlockers and Solutions Attempted:\\n1. Data format inconsistencies:\\n   - Attempted: Created unified schema mapper - partially successful but missing edge cases\\n   - Attempted: Contacted meter manufacturer for specs - waiting on response\\n   \\n2. Feature engineering requirements:\\n   - Attempted: Reviewed similar projects in literature - found 3 relevant papers\\n   - Attempted: Built prototype with basic features - accuracy only 67%, need guidance\\n\\nTimeline Assessment: On track to complete planned work, but may need 2-3 extra hours for blocker resolution.',
      files: ['Progress_Report_Detailed.pdf', 'Data_Pipeline_Code_v2.zip', 'Metrics_Dashboard.xlsx'],
      aiFeedback: {
        status: 'Revision Required',
        whatWell: "Much better! You've included progress metrics and documented your attempted solutions clearly. The transparency about both successes and challenges is valuable for team coordination.",
        areasToImprove: "Looking at your progress report, I've identified an opportunity to enhance your project management approach. While you've mentioned completion percentages, I'd like to see more granular breakdown of remaining work with time estimates. Consider using a critical path analysis mindset: which tasks must be completed before others can begin? Are there any dependencies blocking progress?",
        requiredActions: "Add a brief timeline showing when you plan to complete each remaining task, with dependency relationships clearly marked. For each blocker you mentioned, document at least one attempted solution and explain specifically why it didn't resolve the issue."
      },
      supervisorFeedback: "Good improvement on metrics, Ali. Regarding your data format blocker - I have some schema templates from previous energy projects that might help. Let's meet Thursday 2pm to review these. For feature engineering, start with temporal features (hour of day, day of week) and weather correlation - these typically give good baseline performance."
    },
    {
      round: 3,
      submittedDate: '19 March 2025',
      submittedTime: '09:45',
      activityTitle: 'Session Progress Update',
      submission: 'Progress Update:\\n\\nCompleted Tasks (with metrics):\\n- Development environment setup: 100% complete (4 hours spent / 4 estimated)\\n- Initial data pipeline created: 100% complete (6 hours / 6 estimated)\\n- Connected to test smart meter data source: 100% complete (3 hours / 4 estimated)\\n\\nCurrent Work:\\n- Building data preprocessing module: 65% complete (10 hours / 12 estimated)\\n- Designing ML model architecture: 40% complete (8 hours / 15 estimated)\\n\\nDetailed Timeline with Dependencies:\\n- Complete preprocessing module: By March 21 (2 hours remaining) - BLOCKS model training\\n- Finalize ML architecture: By March 22 (7 hours remaining) - REQUIRES preprocessing completion\\n- Initial model training: By March 24 (8 hours) - REQUIRES architecture finalization\\n- Model validation: By March 26 (4 hours) - REQUIRES trained model\\n\\nBlocker Analysis:\\n1. Data format inconsistencies:\\n   - Solution 1: Unified schema mapper - Failed because: Edge cases for Type-C meters have non-standard timestamp formats\\n   - Solution 2: Manufacturer documentation - Failed because: Response delayed, proceeded with reverse engineering\\n   - Current approach: Built custom parser for each meter type with comprehensive error handling\\n   \\n2. Feature engineering:\\n   - Solution 1: Literature review approach - Failed because: Papers used different data granularity (hourly vs 5-min)\\n   - Solution 2: Basic feature set - Failed because: 67% accuracy insufficient, missing temporal patterns\\n   - Current approach: Implementing rolling averages and time-of-day features based on domain expert consultation',
      files: ['Progress_Report_Final.pdf', 'Timeline_Gantt.pdf', 'Data_Pipeline_v3.zip', 'Blocker_Solutions_Log.docx'],
      aiFeedback: {
        status: 'Feedback Complete',
        whatWell: "Excellent work! You have successfully addressed all previous feedback and demonstrated strong understanding of the requirements. Your submission shows thorough planning, clear thinking, and appropriate detail. The iterative improvements you've made demonstrate professional growth and responsiveness to feedback.",
      }
    },
    // Session Report Activity
    {
      round: 1,
      submittedDate: '22 March 2025',
      submittedTime: '16:00',
      activityTitle: 'Session Report',
      submission: 'Session Reflection:\\n\\nWhat I Accomplished:\\n- Successfully set up complete development environment\\n- Built a robust data pipeline handling multiple meter types\\n- Created initial ML model architecture with 78% validation accuracy\\n- Established testing framework\\n\\nChallenges Faced:\\n- Data format inconsistencies required more time than expected\\n- Feature engineering needed iteration to achieve acceptable accuracy\\n\\nLessons Learned:\\n- Always budget extra time for data quality issues\\n- Early consultation with domain experts saves significant debugging time\\n- Documentation during development is crucial for team knowledge sharing',
      files: ['Session_Reflection.pdf', 'Final_Code_Submission.zip', 'Test_Results.pdf'],
      aiFeedback: {
        status: 'Revision Required',
        whatWell: "Your reflection demonstrates thoughtful analysis of what was accomplished. You've clearly documented the outcomes and lessons learned from this session.",
        areasToImprove: "I've analyzed your reflection and want to highlight an important gap: the connection between your individual work and the broader project ecosystem. While you've effectively documented what you personally accomplished, I'm not seeing clear links to how your work advances the overall project objectives or integrates with other team members' contributions. In collaborative academic projects, it's essential to think systemically—your component doesn't exist in isolation.",
        requiredActions: "Please add a section (approximately 150 words) that explicitly connects your completed work to: (1) The project's major milestones and overall objectives; (2) How your contributions support or enable your teammates' work; (3) Any project-level insights or recommendations."
      },
      supervisorFeedback: "Your reflection shows good self-awareness, Ali. I particularly appreciate your identification of lessons learned. As the AI feedback suggests, please strengthen the connection to broader project goals. Also, consider how your work this session sets up the next phase - this forward-thinking perspective is valuable."
    },
    {
      round: 2,
      submittedDate: '24 March 2025',
      submittedTime: '13:15',
      activityTitle: 'Session Report',
      submission: 'Session Reflection:\\n\\nWhat I Accomplished:\\n- Successfully set up complete development environment\\n- Built a robust data pipeline handling multiple meter types\\n- Created initial ML model architecture with 78% validation accuracy\\n- Established testing framework\\n\\nChallenges Faced:\\n- Data format inconsistencies required more time than expected\\n- Feature engineering needed iteration to achieve acceptable accuracy\\n\\nLessons Learned:\\n- Always budget extra time for data quality issues\\n- Early consultation with domain experts saves significant debugging time\\n- Documentation during development is crucial for team knowledge sharing\\n\\nConnection to Project Objectives:\\n\\nMy work directly advances Milestone 1: "Establish Core Infrastructure" which was scheduled for completion by end of March. The data pipeline I developed is now the foundation for the entire system—it enables:\\n\\n1. Real-time data ingestion (supporting Alex\'s dashboard development)\\n2. Standardized data format (allowing Maria\'s analytics module to process information)\\n3. Scalable architecture (meeting our requirement to handle 50,000+ meters)\\n\\nThe 78% model accuracy, while preliminary, validates our approach and gives the team confidence to proceed with UI development and user testing in parallel.\\n\\nKey insight for the project: Data quality issues consumed 40% of development time. I recommend allocating dedicated sprint time in future sessions specifically for data validation and cleaning, rather than treating it as overhead within feature development.\\n\\nThis foundation unblocks the next phase where teammates can build specialized optimization algorithms on top of the standardized pipeline.',
      files: ['Session_Reflection_Final.pdf', 'Final_Code_v2.zip', 'Test_Results_Complete.pdf', 'Integration_Guide.pdf'],
      aiFeedback: {
        status: 'Feedback Complete',
        whatWell: "Excellent work! You have successfully addressed all previous feedback and demonstrated strong understanding of the requirements. Your submission shows thorough reflection, clear documentation, and appropriate connections to project objectives. The improvements you've made demonstrate professional growth and responsiveness to feedback.",
      },
      supervisorFeedback: "Outstanding improvement, Ali! Your connection to project objectives is clear and well-articulated. The insights about data quality time allocation are valuable for the entire team. This demonstrates mature project thinking. Well done - session approved!"
    }
  ];

  const getSessionName = () => "Session 1 – Project Initiation";
  
  const getStatusBadge = (status: 'Revision Required' | 'Feedback Complete') => {
    if (status === 'Feedback Complete') {
      return (
        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle className="w-4 h-4 text-green-700" />
          <span className="text-sm text-green-900">Approved</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 px-3 py-1 bg-yellow-50 border border-yellow-200 rounded-lg">
        <AlertCircle className="w-4 h-4 text-yellow-700" />
        <span className="text-sm text-yellow-900">Revision Required</span>
      </div>
    );
  };

  // Group submissions by activity
  const activitiesMap = new Map<string, SubmissionRecord[]>();
  sessionHistory.forEach(record => {
    const existing = activitiesMap.get(record.activityTitle) || [];
    existing.push(record);
    activitiesMap.set(record.activityTitle, existing);
  });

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
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900">Session Activity History</h2>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-700" />
              <span className="text-green-900">Session Completed</span>
            </div>
          </div>
          <p className="text-gray-600">{getSessionName()}</p>
          <div className="mt-4 flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>3 Activities Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>8 Total Submissions</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>8 March – 24 March 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="space-y-8">
          {Array.from(activitiesMap.entries()).map(([activityTitle, submissions], activityIndex) => (
            <div key={activityIndex} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Activity Header */}
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-gray-900">{activityTitle}</h3>
                  <span className="text-sm text-gray-600">
                    {submissions.length} {submissions.length === 1 ? 'Submission' : 'Submissions'}
                  </span>
                </div>
              </div>

              {/* Submissions Timeline */}
              <div className="p-6">
                <div className="space-y-6">
                  {submissions.map((record, index) => (
                    <div key={index} className="relative">
                      {/* Timeline Line */}
                      {index < submissions.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                      )}

                      <div className="relative">
                        {/* Round Header */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white relative z-10">
                            <span className="text-blue-700">{record.round}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="text-gray-900">Submission Round {record.round}</h4>
                                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{record.submittedDate}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{record.submittedTime}</span>
                                  </div>
                                </div>
                              </div>
                              {getStatusBadge(record.aiFeedback.status)}
                            </div>
                          </div>
                        </div>

                        {/* Submission Content */}
                        <div className="ml-16 space-y-4">
                          {/* Student Submission */}
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              Student Submission
                            </label>
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                              <p className="text-gray-700 text-sm whitespace-pre-wrap">
                                {record.submission}
                              </p>
                            </div>
                          </div>

                          {/* Files */}
                          {record.files.length > 0 && (
                            <div>
                              <label className="block text-sm text-gray-600 mb-2">
                                Submitted Files
                              </label>
                              <div className="flex flex-wrap gap-2">
                                {record.files.map((file, fileIndex) => (
                                  <div 
                                    key={fileIndex}
                                    className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                                  >
                                    <FileText className="w-4 h-4 text-gray-500" />
                                    <span className="text-gray-700">{file}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* AI Feedback */}
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <Sparkles className="w-4 h-4 text-blue-600" />
                              <label className="text-sm text-gray-900">
                                AI Feedback
                              </label>
                            </div>
                            
                            <div className="space-y-3">
                              {/* What You Did Well */}
                              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex items-start gap-2 mb-2">
                                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                  <span className="text-sm text-green-900">What You Did Well</span>
                                </div>
                                <p className="text-sm text-green-800 ml-6">
                                  {record.aiFeedback.whatWell}
                                </p>
                              </div>

                              {/* Areas to Improve */}
                              {record.aiFeedback.areasToImprove && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                  <div className="flex items-start gap-2 mb-2">
                                    <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-blue-900">Areas to Improve</span>
                                  </div>
                                  <p className="text-sm text-blue-800 ml-6">
                                    {record.aiFeedback.areasToImprove}
                                  </p>
                                </div>
                              )}

                              {/* Required Actions */}
                              {record.aiFeedback.requiredActions && (
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                  <div className="flex items-start gap-2 mb-2">
                                    <AlertCircle className="w-4 h-4 text-yellow-700 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm text-yellow-900">Required Actions</span>
                                  </div>
                                  <p className="text-sm text-yellow-800 ml-6">
                                    {record.aiFeedback.requiredActions}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Supervisor Feedback */}
                          {record.supervisorFeedback && (
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <User className="w-4 h-4 text-purple-600" />
                                <label className="text-sm text-gray-900">
                                  Supervisor Feedback
                                </label>
                              </div>
                              
                              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                <div className="flex items-start gap-3 mb-2">
                                  <User className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-sm text-purple-900">Dr Jane Smith</p>
                                    <p className="text-xs text-purple-700">Supervisor</p>
                                  </div>
                                </div>
                                <p className="text-sm text-purple-900 ml-7">
                                  {record.supervisorFeedback}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-green-900 mb-2">Session Successfully Completed</h3>
              <p className="text-green-800">
                All activities have been approved. The student demonstrated excellent responsiveness to feedback 
                and showed consistent improvement through multiple revision rounds. Total of 8 submissions across 
                3 activities with comprehensive documentation and iterative refinement.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}