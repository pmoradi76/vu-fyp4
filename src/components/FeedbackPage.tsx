import { GraduationCap, ArrowLeft, FileText, AlertCircle, CheckCircle, Sparkles, User } from 'lucide-react';

interface FeedbackPageProps {
  sessionId: number;
  activityTitle: string;
  submission: string;
  files: File[];
  revisionRound: number;
  onRevise: () => void;
  onBack: () => void;
}

export function FeedbackPage({ sessionId, activityTitle, submission, files, revisionRound, onRevise, onBack }: FeedbackPageProps) {
  // Session Report completes after round 2 (one feedback + one revision)
  // Other activities complete after round 3
  const isFeedbackComplete = activityTitle === 'Session Report' ? revisionRound === 2 : revisionRound === 3;
  
  // Generate feedback based on activity type and revision round
  const getFeedback = () => {
    // Approved feedback
    if (isFeedbackComplete) {
      return {
        whatWell: "Excellent work! You have successfully addressed all previous feedback and demonstrated strong understanding of the requirements. Your submission shows thorough planning, clear thinking, and appropriate detail. The iterative improvements you've made demonstrate professional growth and responsiveness to feedback.",
        areasToImprove: "",
        requiredActions: ""
      };
    }

    // Round 2: Second revision feedback
    if (revisionRound === 2) {
      if (activityTitle === 'Session Start') {
        return {
          whatWell: "Good improvement! You've added more justification for your design decisions and included relevant technical references. I can see you've put thought into addressing the previous feedback points.",
          areasToImprove: "After analyzing your updated submission, I notice that while you've included technical references, the connection between your architectural choices and real-world constraints could be strengthened. Consider this: when explaining why you chose a particular architecture pattern, include a specific scenario that demonstrates its advantages in your project context. For example, if you're using a microservices architecture, explain how it specifically addresses scalability requirements for the energy optimization system. Additionally, I'd recommend adding quantitative reasoning where possible—for instance, expected response times, data throughput considerations, or resource utilization metrics that justify your design choices.",
          requiredActions: "Include at least one detailed use case scenario that validates your architecture decisions. This should demonstrate how your chosen approach handles a specific challenge in the AI-driven energy optimization context. Please also add brief performance or scalability considerations that informed your choices."
        };
      } else if (activityTitle === 'Session Mid-Point') {
        return {
          whatWell: "Much better! You've included progress metrics and documented your attempted solutions clearly. The transparency about both successes and challenges is valuable for team coordination.",
          areasToImprove: "Looking at your progress report, I've identified an opportunity to enhance your project management approach. While you've mentioned completion percentages, I'd like to see more granular breakdown of remaining work with time estimates. Consider using a critical path analysis mindset: which tasks must be completed before others can begin? Are there any dependencies blocking progress? Also, when you mention attempted solutions to blockers, it would be helpful to include why each approach didn't work—this demonstrates deeper problem-solving analysis and helps prevent others from trying the same unsuccessful approaches. Think about including risk factors for any incomplete tasks.",
          requiredActions: "Add a brief timeline showing when you plan to complete each remaining task, with dependency relationships clearly marked. For each blocker you mentioned, document at least one attempted solution and explain specifically why it didn't resolve the issue."
        };
      } else if (activityTitle === 'Session Report') {
        // Session Report: Round 2 is approved - no more feedback needed
        return {
          whatWell: "Excellent work! You have successfully addressed all previous feedback and demonstrated strong understanding of the requirements. Your submission shows thorough reflection, clear documentation, and appropriate connections to project objectives. The improvements you've made demonstrate professional growth and responsiveness to feedback.",
          areasToImprove: "",
          requiredActions: ""
        };
      }
    }

    // Round 1: Initial feedback (original feedback)
    if (activityTitle === 'Session Start') {
      return {
        whatWell: "Your planned tasks are clearly described and aligned with the session objectives. You've demonstrated good understanding of the project scope and your role within the team.",
        areasToImprove: "After reviewing your submission, I've identified several areas where additional depth would strengthen your planning. First, while your tasks are well-described, I'm not seeing sufficient justification for the architectural and technical decisions you're proposing. In academic and professional contexts, design choices should be explicitly justified with reference to requirements, constraints, and established best practices. Consider this: why is your chosen approach optimal for this specific project? What alternatives did you consider and why were they rejected? Additionally, I notice a lack of technical references that ground your decisions in existing research or industry standards. Strong technical planning demonstrates awareness of the broader knowledge landscape—it shows you're building on established foundations rather than reinventing solutions. I'd recommend citing relevant papers, frameworks, or proven design patterns that support your approach.",
        requiredActions: "Please revise your submission to include: (1) A clear rationale for each major design decision, explaining why your approach is suitable for the AI-driven energy optimization context; (2) References to at least two technical sources (academic papers, established frameworks, or industry best practices) that support your chosen approach; (3) Brief mention of alternative approaches you considered and why you opted for your proposed solution."
      };
    } else if (activityTitle === 'Session Mid-Point') {
      return {
        whatWell: "You've provided a clear overview of your progress and identified specific blockers. Your honesty about challenges is appreciated and helps the team address issues early.",
        areasToImprove: "Let me provide some analytical observations about your progress report. While you've described your work qualitatively, I'm not seeing the quantitative metrics that would allow for objective progress assessment. In project management, measurability is crucial—vague descriptions like 'making good progress' don't enable data-driven decision making. Consider including specific metrics: What percentage of planned tasks are complete? How many hours have you invested versus estimated? Are you on track with the timeline? Furthermore, regarding the blockers you've identified: I notice you've mentioned what's blocking you, but I'm not seeing detailed information about what you've tried to overcome these obstacles. When documenting blockers, it's important to show problem-solving initiative—what debugging approaches have you attempted? What resources have you consulted? This context helps supervisors provide more targeted assistance and demonstrates professional autonomy.",
        requiredActions: "Please update your submission with: (1) Specific completion metrics for each planned task (e.g., '60% complete', '8 hours spent of 12 estimated'); (2) For each blocker mentioned, document at least two specific solutions you've attempted, including what you tried and why it didn't work; (3) A realistic assessment of whether you'll complete planned work on time, with contingency plans if needed."
      };
    } else if (activityTitle === 'Session Report') {
      return {
        whatWell: "Your reflection demonstrates thoughtful analysis of what was accomplished. You've clearly documented the outcomes and lessons learned from this session.",
        areasToImprove: "I've analyzed your reflection and want to highlight an important gap: the connection between your individual work and the broader project ecosystem. While you've effectively documented what you personally accomplished, I'm not seeing clear links to how your work advances the overall project objectives or integrates with other team members' contributions. In collaborative academic projects, it's essential to think systemically—your component doesn't exist in isolation. How does your completed work enable subsequent phases? Does it resolve any previously identified project-level risks? Are there dependencies other team members were waiting on? Additionally, consider the difference between descriptive and analytical reflection. Describing what happened is good, but analyzing why things happened that way, and what implications this has for future work, demonstrates higher-order thinking. This is what transforms experience into expertise.",
        requiredActions: "Please add a section (approximately 150 words) that explicitly connects your completed work to: (1) The project's major milestones and overall objectives; (2) How your contributions support or enable your teammates' work; (3) Any project-level insights or recommendations based on your experience in this session."
      };
    }
    return {
      whatWell: "Your submission shows good effort and understanding.",
      areasToImprove: "Consider providing more detail and context.",
      requiredActions: "Revise your submission with additional information."
    };
  };

  const feedback = getFeedback();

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
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-gray-900 mb-2">Feedback – {activityTitle}</h2>
              <p className="text-gray-600">Session {sessionId} • Revision Round {revisionRound}</p>
            </div>
            {isFeedbackComplete ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-700" />
                <span className="text-green-900">Approved</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-yellow-700" />
                <span className="text-yellow-900">Revision Required</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Your Submission */}
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-gray-900 mb-4">Your Submission</h3>
              
              {/* Submitted Text */}
              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">
                  Submitted Response
                </label>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 min-h-[200px]">
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {submission || "I planned to focus on system architecture design, including identifying core modules and defining data flows between components."}
                  </p>
                </div>
              </div>

              {/* Submitted Files */}
              {files.length > 0 && (
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Submitted Files
                  </label>
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg"
                      >
                        <FileText className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="text-gray-900">{file.name}</p>
                          <p className="text-sm text-gray-600">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {files.length === 0 && (
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Submitted Files (Sample)
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <FileText className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-gray-900">Architecture_Draft.pdf</p>
                        <p className="text-sm text-gray-600">245 KB</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <FileText className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-gray-900">Design_Notes.docx</p>
                        <p className="text-sm text-gray-600">128 KB</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Intelligent Feedback */}
          <div className="space-y-6">
            {/* AI Feedback */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h3 className="text-gray-900">AI Feedback</h3>
              </div>

              <div className="space-y-6">
                {/* What You Did Well */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <h4 className="text-green-900">What You Did Well</h4>
                  </div>
                  <p className="text-green-800 ml-8">
                    {feedback.whatWell}
                  </p>
                </div>

                {/* Areas to Improve - Only show if not approved */}
                {!isFeedbackComplete && feedback.areasToImprove && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <h4 className="text-blue-900">Areas to Improve</h4>
                    </div>
                    <p className="text-blue-800 ml-8">
                      {feedback.areasToImprove}
                    </p>
                  </div>
                )}

                {/* Required Actions - Only show if not approved */}
                {!isFeedbackComplete && feedback.requiredActions && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <AlertCircle className="w-5 h-5 text-yellow-700 flex-shrink-0 mt-0.5" />
                      <h4 className="text-yellow-900">Required Actions</h4>
                    </div>
                    <p className="text-yellow-800 ml-8">
                      {feedback.requiredActions}
                    </p>
                  </div>
                )}

                {/* Approval Message */}
                {isFeedbackComplete && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <h4 className="text-green-900">Status</h4>
                    </div>
                    <p className="text-green-800 ml-8">
                      Your submission has been approved! No further revisions are required. You may now proceed to the next activity.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Supervisor Feedback - Show for Round 1 and above */}
            {revisionRound >= 1 && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-6">
                  <User className="w-5 h-5 text-purple-600" />
                  <h3 className="text-gray-900">Supervisor Feedback</h3>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <User className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-purple-900 mb-1">Dr Jane Smith</h4>
                      <p className="text-sm text-purple-700">Supervisor • Computer Science Department</p>
                    </div>
                  </div>
                  <div className="ml-8">
                    <p className="text-purple-900 leading-relaxed">
                      {revisionRound === 1 && activityTitle === 'Session Planning' && (
                        "Good planning approach. I agree with the AI feedback - please focus especially on adding technical justifications for your design decisions. Also, I'd recommend scheduling a brief meeting with me next week to discuss your ML algorithm choices in more detail. The LSTM approach shows promise for time-series energy data."
                      )}
                      {revisionRound === 1 && activityTitle === 'Session Progress Update' && (
                        "Thank you for the honest progress update. The AI feedback is spot-on regarding quantitative metrics. Additionally, I noticed you mentioned data quality issues - this is common in energy datasets. Please document the specific data cleaning steps you've taken so we can discuss best practices in our next supervision meeting."
                      )}
                      {revisionRound === 1 && activityTitle === 'Session Report' && (
                        "Your reflection shows good self-awareness. I particularly appreciate your identification of lessons learned. As the AI feedback suggests, please strengthen the connection to broader project goals. Also, consider how your work this session sets up the next phase - this forward-thinking perspective is valuable."
                      )}
                      {revisionRound === 2 && (
                        "Excellent improvements! You've addressed my previous concerns comprehensively. Your revised submission demonstrates strong responsiveness to feedback and deeper analytical thinking. Well done - you can proceed to the next activity."
                      )}
                      {revisionRound === 3 && (
                        "Outstanding work throughout this iterative process. Your final submission shows significant growth from the initial version. The level of detail and technical rigor is now appropriate for this stage of your project. Approved."
                      )}
                    </p>
                  </div>
                </div>

                {revisionRound === 1 && (
                  <div className="mt-4 flex items-start gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-purple-900">
                      <strong>Note:</strong> Your supervisor has provided additional feedback to complement the AI analysis. Please address both sets of feedback in your revision.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex flex-col gap-3">
                {!isFeedbackComplete ? (
                  <>
                    <button
                      onClick={onRevise}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                    >
                      Revise Submission
                    </button>
                    <button
                      className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      View Previous Versions
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={onBack}
                      className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 active:bg-green-800 transition-colors"
                    >
                      Continue to Next Activity
                    </button>
                    <button
                      className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      View Previous Versions
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}