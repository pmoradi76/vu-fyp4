import { GraduationCap, ArrowLeft, User, FileText, Sparkles, Send, CheckCircle, Clock, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ActivityReviewProps {
  projectId: number;
  sessionId: number;
  activityName: string;
  onBack: () => void;
}

interface SubmissionRound {
  round: number;
  submissionText: string;
  uploadedFiles: { name: string; size: number }[];
  submittedDate: string;
  aiFeedback?: string;
  aiFeedbackDate?: string;
  supervisorFeedback?: string;
  supervisorFeedbackDate?: string;
  status: 'Pending Review' | 'Feedback Sent' | 'Feedback Complete';
}

interface StudentSubmissions {
  studentId: string;
  studentName: string;
  rounds: SubmissionRound[];
  overallStatus: 'Feedback Complete' | 'In Progress';
}

const mockSubmissions: Record<number, Record<number, Record<string, StudentSubmissions[]>>> = {
  1: { // Project 1
    1: { // Session 1
      'Session Planning': [
        {
          studentId: 'S123456',
          studentName: 'Ali Rezaei',
          overallStatus: 'Feedback Complete',
          rounds: [
            {
              round: 1,
              submissionText: 'For this session, I plan to focus on understanding the project requirements and conducting initial research on energy optimization techniques. I will review relevant literature on machine learning applications in smart building systems.',
              uploadedFiles: [
                { name: 'research_plan.pdf', size: 245000 }
              ],
              submittedDate: '2025-12-08',
              aiFeedback: 'Good start Ali. Your research plan shows clear direction. However, please add more specific details about:\n1. Which ML algorithms you plan to explore\n2. Timeline breakdown for each task\n3. Risk assessment\n\nPlease revise and resubmit.',
              aiFeedbackDate: '2025-12-08',
              supervisorFeedback: 'I agree with the AI feedback. Also, please research LSTM networks specifically for time-series energy data. Schedule a meeting with me next week to discuss your approach.',
              supervisorFeedbackDate: '2025-12-09',
              status: 'Feedback Sent'
            },
            {
              round: 2,
              submissionText: 'Updated based on feedback: I have refined my research plan with specific focus on LSTM and Random Forest algorithms for energy prediction. Timeline breakdown:\n- Week 1-2: Literature review and dataset selection\n- Week 3: Data preprocessing\n- Week 4: Initial model development\n\nRisk Assessment:\n- Data quality issues - Mitigation: Have backup datasets\n- Algorithm complexity - Mitigation: Start with simpler models\n- Time constraints - Mitigation: Prioritize core features',
              uploadedFiles: [
                { name: 'revised_research_plan_v2.pdf', size: 312000 },
                { name: 'timeline_detailed.xlsx', size: 89000 }
              ],
              submittedDate: '2025-12-10',
              aiFeedback: 'Excellent improvement! Your revised plan addresses the previous concerns. The risk assessment is comprehensive and the timeline is realistic.',
              aiFeedbackDate: '2025-12-10',
              supervisorFeedback: 'Great work Ali! This is exactly what I was looking for. Your risk mitigation strategies are well thought out. You can proceed to the next phase.',
              supervisorFeedbackDate: '2025-12-10',
              status: 'Feedback Complete'
            }
          ]
        },
        {
          studentId: 'S123457',
          studentName: 'Sara Nguyen',
          overallStatus: 'In Progress',
          rounds: [
            {
              round: 1,
              submissionText: 'My focus for this session is to research IoT sensor integration with ML models. I will explore different sensor types and data collection methods suitable for energy monitoring in smart buildings.',
              uploadedFiles: [
                { name: 'iot_research.pdf', size: 198000 }
              ],
              submittedDate: '2025-12-09',
              aiFeedback: 'Sara, your IoT research is good but lacks depth in the following areas:\n1. No specific sensor models mentioned\n2. Missing data format specifications\n3. Need more detail on integration protocols\n\nPlease expand on these points and resubmit.',
              aiFeedbackDate: '2025-12-09',
              supervisorFeedback: 'Please also consider power consumption of different sensors and how that impacts the overall system design.',
              supervisorFeedbackDate: '2025-12-10',
              status: 'Feedback Sent'
            },
            {
              round: 2,
              submissionText: 'Updated approach based on feedback:\n\nSpecific sensors to explore:\n- DHT22 for temperature/humidity\n- ACS712 for current sensing\n- BH1750 for light levels\n\nData formats: JSON via MQTT protocol\nIntegration: Using Node-RED for data flow management\n\nI have also researched edge computing options for real-time processing.',
              uploadedFiles: [
                { name: 'iot_research_v2.pdf', size: 256000 },
                { name: 'sensor_specifications.pdf', size: 145000 }
              ],
              submittedDate: '2025-12-12',
              status: 'Pending Review'
            }
          ]
        },
        {
          studentId: 'S123458',
          studentName: 'John Lee',
          overallStatus: 'In Progress',
          rounds: [
            {
              round: 1,
              submissionText: 'I will focus on setting up the technical infrastructure and cloud platform research. Planning to evaluate AWS IoT Core and Azure IoT Hub for handling real-time sensor data streams.',
              uploadedFiles: [
                { name: 'cloud_platform_comparison.docx', size: 198000 }
              ],
              submittedDate: '2025-12-11',
              status: 'Pending Review'
            }
          ]
        }
      ],
      'Session Progress Update': [
        {
          studentId: 'S123456',
          studentName: 'Ali Rezaei',
          overallStatus: 'Feedback Complete',
          rounds: [
            {
              round: 1,
              submissionText: 'Progress update: I have completed the literature review and selected three datasets. Currently working on data preprocessing and cleaning. Initial exploratory data analysis shows promising patterns.',
              uploadedFiles: [
                { name: 'progress_report.pdf', size: 289000 }
              ],
              submittedDate: '2025-12-13',
              aiFeedback: 'Great progress Ali! Your work is on track.',
              aiFeedbackDate: '2025-12-13',
              supervisorFeedback: 'Excellent progress. Keep up the good work!',
              supervisorFeedbackDate: '2025-12-13',
              status: 'Feedback Complete'
            }
          ]
        }
      ],
      'Session Report': []
    }
  }
};

export function ActivityReview({ projectId, sessionId, activityName, onBack }: ActivityReviewProps) {
  const submissions = mockSubmissions[projectId]?.[sessionId]?.[activityName] || [];
  const [selectedStudent, setSelectedStudent] = useState<string | null>(submissions[0]?.studentId || null);
  const [selectedRound, setSelectedRound] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [expandedHistory, setExpandedHistory] = useState<Record<number, boolean>>({});

  const selectedStudentData = submissions.find(s => s.studentId === selectedStudent);
  const currentRound = selectedRound || (selectedStudentData?.rounds.length || 1);
  const selectedSubmission = selectedStudentData?.rounds[currentRound - 1];

  const toggleHistoryExpand = (round: number) => {
    setExpandedHistory(prev => ({
      ...prev,
      [round]: !prev[round]
    }));
  };

  const handleStudentSelect = (studentId: string) => {
    setSelectedStudent(studentId);
    setSelectedRound(null); // Reset to latest round
    setFeedback('');
  };

  const handleRoundSelect = (round: number) => {
    setSelectedRound(round);
    setFeedback('');
  };

  const handleGenerateAIFeedback = () => {
    if (!selectedSubmission) return;
    
    setIsGeneratingAI(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const aiFeedback = `Thank you for your submission, ${selectedStudentData?.studentName}. Here is my feedback for Round ${currentRound}:\n\nStrengths:\n• Your ${currentRound === 1 ? 'initial' : 'revised'} plan demonstrates a clear understanding of the project objectives\n• The approach you've outlined is ${currentRound === 1 ? 'well-structured' : 'significantly improved from the previous round'}\n• Good identification of relevant ${activityName === 'Session Start' ? 'research areas' : 'progress milestones'}\n\nAreas for Improvement:\n• Consider adding more specific metrics for measuring success\n• Include a risk assessment section with mitigation strategies\n• Provide more detail on the methodologies you plan to employ\n\nRecommendations:\n• Review recent papers (2023-2024) on energy optimization in smart buildings\n• Consider incorporating time-series analysis techniques\n• Schedule a meeting to discuss your approach in more detail\n\nOverall, this is ${currentRound === 1 ? 'a solid start' : 'showing good progress'}. ${currentRound < 3 ? 'Please address the points above and resubmit.' : 'You may proceed to the next phase.'}`;
      
      setFeedback(aiFeedback);
      setIsGeneratingAI(false);
    }, 1500);
  };

  const handleSendFeedback = () => {
    if (!feedback.trim()) {
      alert('Please provide feedback before sending.');
      return;
    }
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      alert('Feedback sent to student successfully!');
      setFeedback('');
    }, 500);
  };

  const handleApproveSubmission = () => {
    if (window.confirm(`Are you sure you want to approve ${selectedStudentData?.studentName}'s Round ${currentRound} submission?`)) {
      alert('Submission approved! Student can proceed.');
    }
  };

  const getStatusBadge = (status: SubmissionRound['status'], size: 'sm' | 'xs' = 'xs') => {
    const sizeClasses = size === 'sm' ? 'px-3 py-1 text-sm' : 'px-2 py-1 text-xs';
    const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-3 h-3';
    
    switch (status) {
      case 'Approved':
        return (
          <div className={`flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 rounded-full ${sizeClasses}`}>
            <CheckCircle className={iconSize} />
            <span>Approved</span>
          </div>
        );
      case 'Feedback Sent':
        return (
          <div className={`flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full ${sizeClasses}`}>
            <Clock className={iconSize} />
            <span>Feedback Sent</span>
          </div>
        );
      case 'Pending Review':
        return (
          <div className={`flex items-center gap-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full ${sizeClasses}`}>
            <AlertCircle className={iconSize} />
            <span>Pending Review</span>
          </div>
        );
    }
  };

  const getOverallStatusBadge = (status: StudentSubmissions['overallStatus']) => {
    if (status === 'Feedback Complete') {
      return (
        <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs">
          <CheckCircle className="w-3 h-3" />
          <span>All Approved</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs">
        <Clock className="w-3 h-3" />
        <span>In Progress</span>
      </div>
    );
  };

  // Separate approved and in-progress students
  const approvedStudents = submissions.filter(s => s.overallStatus === 'Feedback Complete');
  const inProgressStudents = submissions.filter(s => s.overallStatus === 'In Progress');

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
          <h2 className="text-gray-900 mb-2">{activityName} – Student Submissions</h2>
          <p className="text-gray-600">Session {sessionId} • Review submissions and provide feedback</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Student List */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden sticky top-6">
              <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
                <h3 className="text-gray-900">Students</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {inProgressStudents.length} pending • {approvedStudents.length} approved
                </p>
              </div>

              <div className="divide-y divide-gray-200 max-h-[calc(100vh-250px)] overflow-y-auto">
                {/* In Progress Students */}
                {inProgressStudents.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-blue-50">
                      <p className="text-xs text-blue-900">Needs Review</p>
                    </div>
                    {inProgressStudents.map((student) => (
                      <button
                        key={student.studentId}
                        onClick={() => handleStudentSelect(student.studentId)}
                        className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                          selectedStudent === student.studentId ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-900 truncate">{student.studentName}</p>
                            <p className="text-xs text-gray-600 mt-1">
                              {student.rounds.length} {student.rounds.length === 1 ? 'round' : 'rounds'}
                            </p>
                            <div className="mt-2">
                              {getOverallStatusBadge(student.overallStatus)}
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Approved Students */}
                {approvedStudents.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-green-50">
                      <p className="text-xs text-green-900">Approved</p>
                    </div>
                    {approvedStudents.map((student) => (
                      <button
                        key={student.studentId}
                        onClick={() => handleStudentSelect(student.studentId)}
                        className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                          selectedStudent === student.studentId ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-900 truncate">{student.studentName}</p>
                            <p className="text-xs text-gray-600 mt-1">
                              {student.rounds.length} {student.rounds.length === 1 ? 'round' : 'rounds'}
                            </p>
                            <div className="mt-2">
                              {getOverallStatusBadge(student.overallStatus)}
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {submissions.length === 0 && (
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-500">No submissions yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Submission Details and Feedback */}
          <div className="lg:col-span-3 space-y-6">
            {!selectedStudentData ? (
              <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <p className="text-gray-500">Select a student to view their submissions</p>
              </div>
            ) : (
              <>
                {/* Round Navigation */}
                {selectedStudentData.rounds.length > 1 && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <p className="text-sm text-gray-700">View Round:</p>
                      <div className="flex gap-2">
                        {selectedStudentData.rounds.map((round) => (
                          <button
                            key={round.round}
                            onClick={() => handleRoundSelect(round.round)}
                            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                              (selectedRound || selectedStudentData.rounds.length) === round.round
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            Round {round.round}
                            {round.status === 'Approved' && <CheckCircle className="w-3 h-3 inline ml-1" />}
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 ml-auto">
                        Latest: Round {selectedStudentData.rounds.length}
                      </p>
                    </div>
                  </div>
                )}

                {/* Current Submission Panel */}
                {selectedSubmission && (
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-gray-900">{selectedStudentData.studentName}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Student ID: {selectedStudentData.studentId} • Submitted: {selectedSubmission.submittedDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-sm">
                            Round {currentRound}
                          </div>
                          {getStatusBadge(selectedSubmission.status, 'sm')}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-6">
                      {/* Submission Text */}
                      <div>
                        <label className="block text-sm text-gray-700 mb-3">Submission Content</label>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                            {selectedSubmission.submissionText}
                          </p>
                        </div>
                      </div>

                      {/* Uploaded Files */}
                      {selectedSubmission.uploadedFiles.length > 0 && (
                        <div>
                          <label className="block text-sm text-gray-700 mb-3">Uploaded Files</label>
                          <div className="space-y-2">
                            {selectedSubmission.uploadedFiles.map((file, index) => (
                              <div 
                                key={index}
                                className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg"
                              >
                                <div className="flex items-center gap-3">
                                  <FileText className="w-4 h-4 text-gray-600" />
                                  <div>
                                    <p className="text-sm text-gray-900">{file.name}</p>
                                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                                  </div>
                                </div>
                                <button className="text-sm text-blue-600 hover:text-blue-700">
                                  Download
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* AI Feedback (if exists) */}
                      {selectedSubmission.aiFeedback && (
                        <div className="border-t border-gray-200 pt-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-4 h-4 text-blue-600" />
                            <label className="block text-sm text-gray-700">AI Feedback ({selectedSubmission.aiFeedbackDate})</label>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                              {selectedSubmission.aiFeedback}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Supervisor Feedback (if exists) */}
                      {selectedSubmission.supervisorFeedback && (
                        <div className="border-t border-gray-200 pt-6">
                          <div className="flex items-center gap-2 mb-3">
                            <User className="w-4 h-4 text-purple-600" />
                            <label className="block text-sm text-gray-700">Supervisor Feedback ({selectedSubmission.supervisorFeedbackDate})</label>
                          </div>
                          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                            <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                              {selectedSubmission.supervisorFeedback}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Submission History */}
                {selectedStudentData.rounds.length > 1 && (
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
                      <h3 className="text-gray-900">Submission History</h3>
                    </div>
                    <div className="p-6 space-y-4">
                      {selectedStudentData.rounds.map((round, index) => (
                        <div key={round.round} className="border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => toggleHistoryExpand(round.round)}
                            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-sm">
                                Round {round.round}
                              </div>
                              {getStatusBadge(round.status, 'sm')}
                              <span className="text-sm text-gray-600">{round.submittedDate}</span>
                            </div>
                            {expandedHistory[round.round] ? (
                              <ChevronUp className="w-5 h-5 text-gray-600" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-600" />
                            )}
                          </button>
                          
                          {expandedHistory[round.round] && (
                            <div className="p-4 bg-white border-t border-gray-200 space-y-4">
                              <div>
                                <p className="text-sm text-gray-700 mb-2">Submission:</p>
                                <p className="text-sm text-gray-800 leading-relaxed">{round.submissionText}</p>
                              </div>
                              {round.feedback && (
                                <div>
                                  <p className="text-sm text-gray-700 mb-2">Feedback ({round.feedbackDate}):</p>
                                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                    <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{round.feedback}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Feedback Section - Only show if current round needs review */}
                {selectedSubmission && selectedSubmission.status === 'Pending Review' && (
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
                      <h3 className="text-gray-900">Provide Feedback</h3>
                    </div>

                    <div className="p-6 space-y-4">
                      {/* AI Generate Button */}
                      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-2">AI-generated feedback will appear below and can be edited before sending.</p>
                          <button
                            onClick={handleGenerateAIFeedback}
                            disabled={isGeneratingAI}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 transition-colors"
                          >
                            <Sparkles className="w-4 h-4" />
                            <span>{isGeneratingAI ? 'Generating...' : 'Generate AI Feedback'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Feedback Text Area */}
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">Feedback Content</label>
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Enter your feedback here or generate AI feedback to get started. You can edit AI-generated feedback before sending."
                          className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                        <button
                          onClick={handleSendFeedback}
                          disabled={isSending || !feedback.trim()}
                          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
                        >
                          <Send className="w-4 h-4" />
                          <span>{isSending ? 'Sending...' : 'Send Feedback to Student'}</span>
                        </button>

                        <button
                          onClick={handleApproveSubmission}
                          className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 active:bg-green-800 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Approve Submission</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Message for already approved/feedback sent */}
                {selectedSubmission && selectedSubmission.status !== 'Pending Review' && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-3">
                        {selectedSubmission.status === 'Approved' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <Clock className="w-6 h-6 text-blue-600" />
                        )}
                      </div>
                      <p className="text-gray-900 mb-1">
                        {selectedSubmission.status === 'Approved' 
                          ? 'This submission has been approved' 
                          : 'Feedback has been sent'}
                      </p>
                      <p className="text-sm text-gray-600">
                        {selectedSubmission.status === 'Approved'
                          ? 'Student can proceed to the next activity'
                          : 'Waiting for student to submit revised version'}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}