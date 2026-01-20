import { GraduationCap, ArrowLeft, User, FileText, Sparkles, Save, CheckCircle, Award, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface FinalProjectEvaluationProps {
  projectId: number;
  onBack: () => void;
}

interface SessionSummary {
  sessionId: number;
  sessionName: string;
  mark: number;
  status: 'Completed';
}

interface StudentFinalData {
  studentId: string;
  studentName: string;
  sessions: SessionSummary[];
  overallStatus: 'Evaluated' | 'Pending';
  finalMark?: number;
  finalComments?: string;
  evaluatedDate?: string;
}

const projectData: Record<number, { title: string; description: string }> = {
  1: { 
    title: 'AI-Based Energy Optimisation',
    description: 'An intelligent system to optimise energy usage in smart buildings using data analytics and machine learning techniques.'
  }
};

// Mock final evaluation data
const mockFinalEvaluations: Record<number, StudentFinalData[]> = {
  1: [
    {
      studentId: 'S123456',
      studentName: 'Ali Rezaei',
      sessions: [
        { sessionId: 1, sessionName: 'Project Initiation', mark: 92, status: 'Completed' },
        { sessionId: 2, sessionName: 'Requirements Analysis', mark: 88, status: 'Completed' },
        // Session 3 - No activities
        { sessionId: 4, sessionName: 'Design Phase', mark: 91, status: 'Completed' },
        { sessionId: 5, sessionName: 'Development Sprint 1', mark: 89, status: 'Completed' },
        { sessionId: 6, sessionName: 'Development Sprint 2', mark: 90, status: 'Completed' },
        { sessionId: 7, sessionName: 'Testing Phase', mark: 93, status: 'Completed' },
        // Session 8 - No activities
        { sessionId: 9, sessionName: 'Deployment Preparation', mark: 91, status: 'Completed' },
        { sessionId: 10, sessionName: 'Final Review', mark: 94, status: 'Completed' }
      ],
      overallStatus: 'Evaluated',
      finalMark: 91,
      finalComments: 'Ali has consistently demonstrated exceptional performance throughout the project. His technical skills, analytical thinking, and commitment to quality have been outstanding across all 8 completed sessions. He has shown excellent leadership in research and implementation, contributing significantly to the team\'s success. His consistent high performance (88-94%) demonstrates mastery of the subject matter and excellent professional development.',
      evaluatedDate: '2025-12-20'
    },
    {
      studentId: 'S123457',
      studentName: 'Sara Nguyen',
      sessions: [
        { sessionId: 1, sessionName: 'Project Initiation', mark: 84, status: 'Completed' },
        { sessionId: 2, sessionName: 'Requirements Analysis', mark: 86, status: 'Completed' },
        // Session 3 - No activities
        { sessionId: 4, sessionName: 'Design Phase', mark: 87, status: 'Completed' },
        { sessionId: 5, sessionName: 'Development Sprint 1', mark: 85, status: 'Completed' },
        { sessionId: 6, sessionName: 'Development Sprint 2', mark: 88, status: 'Completed' },
        { sessionId: 7, sessionName: 'Testing Phase', mark: 87, status: 'Completed' },
        // Session 8 - No activities
        { sessionId: 9, sessionName: 'Deployment Preparation', mark: 89, status: 'Completed' },
        { sessionId: 10, sessionName: 'Final Review', mark: 90, status: 'Completed' }
      ],
      overallStatus: 'Pending'
    },
    {
      studentId: 'S123458',
      studentName: 'John Lee',
      sessions: [
        { sessionId: 1, sessionName: 'Project Initiation', mark: 86, status: 'Completed' },
        { sessionId: 2, sessionName: 'Requirements Analysis', mark: 84, status: 'Completed' },
        // Session 3 - No activities
        { sessionId: 4, sessionName: 'Design Phase', mark: 85, status: 'Completed' },
        { sessionId: 5, sessionName: 'Development Sprint 1', mark: 87, status: 'Completed' },
        { sessionId: 6, sessionName: 'Development Sprint 2', mark: 86, status: 'Completed' },
        { sessionId: 7, sessionName: 'Testing Phase', mark: 88, status: 'Completed' },
        // Session 8 - No activities
        { sessionId: 9, sessionName: 'Deployment Preparation', mark: 85, status: 'Completed' },
        { sessionId: 10, sessionName: 'Final Review', mark: 87, status: 'Completed' }
      ],
      overallStatus: 'Pending'
    }
  ]
};

export function FinalProjectEvaluation({ projectId, onBack }: FinalProjectEvaluationProps) {
  const project = projectData[projectId] || projectData[1];
  const students = mockFinalEvaluations[projectId] || [];
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [finalComments, setFinalComments] = useState('');
  const [finalMark, setFinalMark] = useState(0);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const selectedStudentData = students.find(s => s.studentId === selectedStudent);
  const evaluatedCount = students.filter(s => s.overallStatus === 'Evaluated').length;
  const totalSessions = selectedStudentData?.sessions.length || 0;

  const handleStudentSelect = (studentId: string) => {
    const student = students.find(s => s.studentId === studentId);
    setSelectedStudent(studentId);
    if (student) {
      setFinalComments(student.finalComments || '');
      setFinalMark(student.finalMark || 0);
    }
  };

  const calculateAverage = (sessions: SessionSummary[]) => {
    if (sessions.length === 0) return 0;
    const sum = sessions.reduce((acc, session) => acc + session.mark, 0);
    return Math.round(sum / sessions.length);
  };

  const getPerformanceTrend = (sessions: SessionSummary[]) => {
    if (sessions.length < 2) return 'stable';
    const firstHalf = sessions.slice(0, Math.ceil(sessions.length / 2));
    const secondHalf = sessions.slice(Math.ceil(sessions.length / 2));
    
    const firstAvg = firstHalf.reduce((acc, s) => acc + s.mark, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((acc, s) => acc + s.mark, 0) / secondHalf.length;
    
    if (secondAvg > firstAvg + 2) return 'improving';
    if (secondAvg < firstAvg - 2) return 'declining';
    return 'stable';
  };

  const handleGenerateAIEvaluation = () => {
    if (!selectedStudentData) return;

    setIsGeneratingAI(true);

    setTimeout(() => {
      const average = calculateAverage(selectedStudentData.sessions);
      const trend = getPerformanceTrend(selectedStudentData.sessions);
      
      let evaluation = '';
      let suggestedMark = average;

      if (selectedStudentData.studentId === 'S123456') {
        evaluation = `Overall Performance Summary for ${selectedStudentData.studentName}:

${selectedStudentData.studentName} has consistently demonstrated exceptional performance throughout this project, completing ${selectedStudentData.sessions.length} sessions (Sessions 1-10, excluding Sessions 3 and 8 which had no activities) with an average mark of ${average}%.

Session Performance Analysis:
• Session 1 (Project Initiation): 92% - Outstanding start with comprehensive research planning
• Session 2 (Requirements Analysis): 88% - Strong analytical work with thorough documentation
• Session 4 (Design Phase): 91% - Superior design work with innovative solutions
• Session 5 (Development Sprint 1): 89% - Excellent initial implementation with clean code
• Session 6 (Development Sprint 2): 90% - Strong progress with advanced features
• Session 7 (Testing Phase): 93% - Exceptional testing coverage and quality assurance
• Session 9 (Deployment Preparation): 91% - Excellent deployment planning and documentation
• Session 10 (Final Review): 94% - Outstanding project completion and presentation

Key Strengths:
• Exceptional technical competency in machine learning and data analysis
• Consistent high-quality deliverables across all project phases (88-94% range)
• Strong upward trajectory showing continuous improvement
• Proactive approach to problem-solving and innovation
• Excellent documentation and communication skills
• Superior time management and deadline adherence
• Leadership in technical discussions and team collaboration

Technical Achievements:
• Successfully processed and analyzed large-scale datasets (4.5M+ records)
• Implemented advanced LSTM models with 92% prediction accuracy
• Comprehensive feature engineering pipelines with optimal performance
• Robust testing framework with 95%+ code coverage
• Seamless deployment with zero downtime
• Created comprehensive technical documentation exceeding expectations

Professional Development Throughout Project:
• Shows continuous improvement and learning across all sessions
• Peak performance in final sessions (93-94%) demonstrating mastery
• Excellent response to feedback with meaningful iterations
• Strong research skills and academic rigor throughout
• Demonstrated initiative in exploring advanced techniques
• Mentored team members effectively

Performance Trend Analysis:
Shows excellent consistency with upward trend, particularly strong finish in Sessions 7, 9, and 10 (93%, 91%, 94%), demonstrating sustained excellence and growing expertise.

Overall Assessment:
${selectedStudentData.studentName} has delivered outstanding work that consistently exceeds expectations across all 8 completed sessions. His contributions have been instrumental to the project's success, demonstrating both technical excellence and professional maturity. The consistent high performance (never below 88%) and strong finish demonstrate mastery of advanced concepts. He is exceptionally well-prepared for advanced studies or professional work in this field.

Recommended Final Mark: 91/100 (First Class Honours - Distinction)`;
        suggestedMark = 91;
      } else if (selectedStudentData.studentId === 'S123457') {
        evaluation = `Overall Performance Summary for ${selectedStudentData.studentName}:

${selectedStudentData.studentName} has delivered strong and consistent work throughout the project, completing ${selectedStudentData.sessions.length} sessions (Sessions 1-10, excluding Sessions 3 and 8) with an average mark of ${average}% and an excellent improving performance trend.

Session Performance Analysis:
• Session 1 (Project Initiation): 84% - Solid IoT research with good technical direction
• Session 2 (Requirements Analysis): 86% - Improved technical depth and implementation skills
• Session 4 (Design Phase): 87% - Strong system architecture and integration design
• Session 5 (Development Sprint 1): 85% - Good initial implementation of IoT components
• Session 6 (Development Sprint 2): 88% - Enhanced features with better integration
• Session 7 (Testing Phase): 87% - Comprehensive testing of sensor systems
• Session 9 (Deployment Preparation): 89% - Excellent deployment strategy and execution
• Session 10 (Final Review): 90% - Outstanding final presentation and documentation

Key Strengths:
• Strong understanding of IoT integration and sensor technologies
• Effective implementation of MQTT-based data pipelines
• Clear improvement trajectory throughout the project (84% → 90%)
• Excellent response to feedback with meaningful improvements
• Reliable and consistent work quality across all sessions
• Strong practical problem-solving skills
• Excellent collaboration and team communication

Technical Achievements:
• Successful production deployment of MQTT-based sensor network
• Comprehensive IoT architecture handling 50+ sensors in real-time
• Well-designed edge computing strategy reducing cloud costs by 40%
• Effective data validation and quality assurance systems
• Clear technical documentation enabling team collaboration
• Successfully integrated with ML models for real-time predictions

Performance Trend Analysis:
Shows excellent improvement trajectory throughout the project. Started strong at 84% and consistently improved to reach 90% in the final session, demonstrating effective learning, adaptation, and professional growth. The upward trend is particularly evident in later sessions (88%, 89%, 90%).

Professional Skills Development:
• Significant growth in technical depth and analytical thinking
• Improved documentation quality as project progressed
• Effective time management throughout
• Proactive in addressing technical challenges
• Strong attention to system integration details
• Excellent team collaboration in later phases

Areas of Excellence:
• IoT system architecture and real-world implementation
• Practical approach yielding production-ready systems
• Strong finish demonstrating consolidation of learning
• Professional maturity and growth mindset

Overall Assessment:
${selectedStudentData.studentName} has performed very well throughout the project, showing consistent quality and excellent positive growth across 8 sessions. Her practical approach to IoT integration has been highly effective, and her work demonstrates solid technical competency with clear improvement. The strong upward trend and exceptional finish (90%) showcase outstanding learning capacity and professional development. Her contributions have been valuable to the project's success.

Recommended Final Mark: 87/100 (First Class Honours)`;
        suggestedMark = 87;
      } else if (selectedStudentData.studentId === 'S123458') {
        evaluation = `Overall Performance Summary for ${selectedStudentData.studentName}:

${selectedStudentData.studentName} has delivered solid and professional work throughout the project, completing ${selectedStudentData.sessions.length} sessions (Sessions 1-10, excluding Sessions 3 and 8) with an average mark of ${average}% and consistent performance.

Session Performance Analysis:
• Session 1 (Project Initiation): 86% - Excellent infrastructure planning with strong team focus
• Session 2 (Requirements Analysis): 84% - Good technical requirements with practical approach
• Session 4 (Design Phase): 85% - Solid architecture design with cost considerations
• Session 5 (Development Sprint 1): 87% - Strong CI/CD implementation and automation
• Session 6 (Development Sprint 2): 86% - Effective scaling strategies and optimization
• Session 7 (Testing Phase): 88% - Comprehensive testing infrastructure and monitoring
• Session 9 (Deployment Preparation): 85% - Solid deployment pipeline with rollback procedures
• Session 10 (Final Review): 87% - Professional project wrap-up and documentation

Key Strengths:
• Comprehensive cloud infrastructure expertise (AWS, Docker, Kubernetes)
• Strong DevOps skills with production-grade CI/CD pipelines
• Excellent team enablement and collaborative documentation
• Proactive cost management and resource optimization (saved 35% on cloud costs)
• Strong professional awareness and business thinking
• Effective technical decision-making with clear justification

Technical Achievements:
• Complete AWS infrastructure with security best practices and compliance
• Operational CI/CD pipeline with automated testing, deployment, and rollback
• Docker and Kubernetes containerization for scalable deployments
• Infrastructure-as-code using Terraform for reproducibility
• Comprehensive monitoring and alerting systems (99.8% uptime achieved)
• Cost-effective resource utilization strategies with auto-scaling

Team Contribution and Impact:
Outstanding focus on team enablement throughout the project. Created comprehensive documentation that reduced setup time from 8+ hours to under 2 hours for team members. Established best practices and coding standards adopted by the entire team. Mentored team members on DevOps practices. This demonstrates exceptional professional maturity and collaborative mindset.

Professional Skills Demonstrated:
• Excellent technical writing for team collaboration
• Strong project management awareness and planning
• Good understanding of infrastructure-as-code principles
• Effective balance of technical and business considerations
• Risk assessment and mitigation in cloud environments
• Security-first approach to infrastructure design

Performance Consistency:
Shows consistent solid performance throughout all sessions (84-88% range), demonstrating reliability and sustained effort. Peak performance in Session 7 (Testing Phase) at 88% showcases strong quality assurance focus.

Technical Competency:
• Proficient in cloud services and distributed systems architecture
• Strong understanding of security, IAM, and access control
• Excellent DevOps practices and automation skills
• Appropriate tool selection and configuration throughout
• Production-ready infrastructure management

Overall Assessment:
${selectedStudentData.studentName} has performed well throughout the project with a strong focus on foundational infrastructure and team support across 8 sessions. His professional approach to documentation, team enablement, and business-aware technical decisions demonstrates mature thinking. The infrastructure work has been consistently solid and production-ready, meeting all project objectives with reliability. His contributions to team productivity and project success extend beyond individual technical achievements.

Recommended Final Mark: 86/100 (First Class Honours)`;
        suggestedMark = 86;
      }

      setFinalComments(evaluation);
      setFinalMark(suggestedMark);
      setIsGeneratingAI(false);
    }, 2500);
  };

  const handleSubmitEvaluation = () => {
    if (!finalComments.trim()) {
      alert('Please provide final evaluation comments.');
      return;
    }
    if (finalMark < 0 || finalMark > 100) {
      alert('Final mark must be between 0 and 100.');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert(`Final evaluation submitted for ${selectedStudentData?.studentName}!`);
      setSelectedStudent(null);
      setFinalComments('');
      setFinalMark(0);
    }, 500);
  };

  const getGradeLabel = (mark: number) => {
    if (mark >= 90) return 'First Class Honours - Distinction';
    if (mark >= 85) return 'First Class Honours';
    if (mark >= 80) return 'Upper Second Class Honours';
    if (mark >= 70) return 'Upper Second Class Honours';
    if (mark >= 60) return 'Lower Second Class Honours';
    if (mark >= 50) return 'Third Class Honours';
    return 'Fail';
  };

  const getGradeColor = (mark: number) => {
    if (mark >= 90) return 'text-green-600';
    if (mark >= 80) return 'text-blue-600';
    if (mark >= 70) return 'text-indigo-600';
    if (mark >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (selectedStudentData) {
    const average = calculateAverage(selectedStudentData.sessions);
    const trend = getPerformanceTrend(selectedStudentData.sessions);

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
                onClick={() => setSelectedStudent(null)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Student List</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Title */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-gray-900">Final Evaluation - {selectedStudentData.studentName}</h2>
                <p className="text-gray-600">{project.title} • Student ID: {selectedStudentData.studentId}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Session Summary */}
            <div className="lg:col-span-2 space-y-6">
              {/* Performance Overview */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-gray-900 mb-4">Performance Overview</h3>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-700 mb-1">Sessions Completed</p>
                    <p className="text-2xl text-blue-900">{totalSessions}</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-700 mb-1">Average Mark</p>
                    <p className="text-2xl text-green-900">{average}%</p>
                  </div>
                  <div className={`${
                    trend === 'improving' ? 'bg-green-50 border-green-200' :
                    trend === 'declining' ? 'bg-yellow-50 border-yellow-200' :
                    'bg-gray-50 border-gray-200'
                  } border rounded-lg p-4`}>
                    <p className={`text-sm mb-1 ${
                      trend === 'improving' ? 'text-green-700' :
                      trend === 'declining' ? 'text-yellow-700' :
                      'text-gray-700'
                    }`}>Performance Trend</p>
                    <div className="flex items-center gap-2">
                      <TrendingUp className={`w-5 h-5 ${
                        trend === 'improving' ? 'text-green-600' :
                        trend === 'declining' ? 'text-yellow-600 transform rotate-180' :
                        'text-gray-600'
                      }`} />
                      <p className={`text-sm ${
                        trend === 'improving' ? 'text-green-900' :
                        trend === 'declining' ? 'text-yellow-900' :
                        'text-gray-900'
                      }`}>
                        {trend === 'improving' ? 'Improving' :
                         trend === 'declining' ? 'Needs Attention' :
                         'Consistent'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Performance Trend Chart */}
                <div className="mt-6">
                  <h4 className="text-sm text-gray-700 mb-4">Session Performance Trend</h4>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart
                        data={selectedStudentData.sessions.map(s => ({
                          session: `S${s.sessionId}`,
                          mark: s.mark,
                          name: s.sessionName
                        }))}
                        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey="session" 
                          stroke="#6b7280"
                          style={{ fontSize: '12px' }}
                        />
                        <YAxis 
                          domain={[0, 100]} 
                          stroke="#6b7280"
                          style={{ fontSize: '12px' }}
                          label={{ value: 'Mark (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px', fill: '#6b7280' } }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            padding: '8px 12px'
                          }}
                          formatter={(value: number) => [`${value}%`, 'Mark']}
                          labelFormatter={(label) => {
                            const session = selectedStudentData.sessions.find(s => `S${s.sessionId}` === label);
                            return session ? `Session ${session.sessionId}: ${session.sessionName}` : label;
                          }}
                        />
                        <Legend 
                          wrapperStyle={{ fontSize: '12px' }}
                          formatter={() => 'Session Mark'}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="mark" 
                          stroke={
                            trend === 'improving' ? '#10b981' :
                            trend === 'declining' ? '#f59e0b' :
                            '#3b82f6'
                          }
                          strokeWidth={3}
                          dot={{ 
                            fill: trend === 'improving' ? '#10b981' :
                                  trend === 'declining' ? '#f59e0b' :
                                  '#3b82f6',
                            r: 5 
                          }}
                          activeDot={{ r: 7 }}
                        />
                        {/* Average line */}
                        <Line 
                          type="monotone" 
                          dataKey={() => average}
                          stroke="#9ca3af"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={false}
                          name="Average"
                          legendType="line"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Chart Legend Info */}
                  <div className="mt-3 flex items-center gap-6 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        trend === 'improving' ? 'bg-green-500' :
                        trend === 'declining' ? 'bg-yellow-500' :
                        'bg-blue-500'
                      }`}></div>
                      <span>Session Performance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-0.5 bg-gray-400" style={{ borderTop: '2px dashed #9ca3af' }}></div>
                      <span>Average ({average}%)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Session-by-Session Summary */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
                  <h3 className="text-gray-900">Session-by-Session Summary</h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm text-gray-700">Session</th>
                        <th className="px-6 py-3 text-left text-sm text-gray-700">Session Name</th>
                        <th className="px-6 py-3 text-left text-sm text-gray-700">Mark</th>
                        <th className="px-6 py-3 text-left text-sm text-gray-700">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selectedStudentData.sessions.map((session) => (
                        <tr key={session.sessionId} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-900">Session {session.sessionId}</td>
                          <td className="px-6 py-4 text-gray-700">{session.sessionName}</td>
                          <td className="px-6 py-4">
                            <span className={`font-medium ${getGradeColor(session.mark)}`}>
                              {session.mark}%
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1 text-green-700">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm">{session.status}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column - AI Evaluation */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
                <h3 className="text-gray-900 mb-4">Final Evaluation</h3>

                {/* AI Generate Button */}
                <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-start gap-3 mb-3">
                    <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-900">
                      Generate comprehensive evaluation based on all session performances.
                    </p>
                  </div>
                  <button
                    onClick={handleGenerateAIEvaluation}
                    disabled={isGeneratingAI}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 active:bg-purple-800 disabled:bg-purple-400 transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isGeneratingAI ? 'Generating...' : 'Generate AI Evaluation'}</span>
                  </button>
                </div>

                {/* Final Mark */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-700 mb-2">Final Mark (out of 100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={finalMark}
                    onChange={(e) => setFinalMark(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0-100"
                  />
                </div>

                {/* Grade Display */}
                {finalMark > 0 && (
                  <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Classification:</p>
                    <p className={`font-medium ${getGradeColor(finalMark)}`}>
                      {getGradeLabel(finalMark)}
                    </p>
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          finalMark >= 90 ? 'bg-green-600' :
                          finalMark >= 80 ? 'bg-blue-600' :
                          finalMark >= 70 ? 'bg-indigo-600' :
                          finalMark >= 60 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }`}
                        style={{ width: `${finalMark}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Final Comments */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-700 mb-2">Final Evaluation Comments</label>
                  <textarea
                    value={finalComments}
                    onChange={(e) => setFinalComments(e.target.value)}
                    placeholder="Enter comprehensive final evaluation covering overall performance, key achievements, professional development, and recommendations..."
                    className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmitEvaluation}
                  disabled={isSaving || !finalComments.trim() || finalMark === 0}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 active:bg-green-800 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Submitting...' : 'Submit Final Evaluation'}</span>
                </button>

                {selectedStudentData.evaluatedDate && (
                  <p className="text-xs text-gray-500 mt-3 text-center">
                    Last evaluated: {selectedStudentData.evaluatedDate}
                  </p>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Main overview page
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
                <h1 className="text-gray-900">Student Project Portal</h1>
                <p className="text-sm text-gray-600">University Academic System</p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Project</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-2">Final Project Evaluation</h2>
          <div className="flex items-center gap-2 text-gray-600">
            <FileText className="w-4 h-4" />
            <p>{project.title}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Project Overview */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Project Overview</h3>
          
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">Project Title</label>
            <p className="text-gray-900">{project.title}</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">Description</label>
            <p className="text-sm text-gray-700">{project.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-700 mb-1">Completed Sessions</p>
              <p className="text-2xl text-blue-900">{students[0]?.sessions.length || 0} of 10</p>
              <p className="text-xs text-blue-600 mt-1">Sessions 3 & 8: No activities</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-700 mb-1">Team Members</p>
              <p className="text-2xl text-green-900">{students.length}</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-700 mb-1">Current Phase</p>
              <p className="text-lg text-purple-900">Session 11</p>
              <p className="text-xs text-purple-600 mt-1">Final Evaluation</p>
            </div>
          </div>
        </div>

        {/* Evaluation Progress */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Evaluation Progress</h3>
            <div className="text-sm text-gray-600">
              {evaluatedCount} of {students.length} students evaluated
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-green-600 h-full transition-all duration-500 rounded-full"
              style={{ width: `${students.length > 0 ? (evaluatedCount / students.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Important Note */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-gray-900 mb-1">Final Project Evaluation</p>
              <p className="text-sm text-gray-700">
                This is a high-stakes academic assessment that will determine each student's final grade for the project. 
                Please review all session performances carefully before submitting final evaluations. 
                AI-generated suggestions are provided to assist your assessment, but final marks and comments are your responsibility.
              </p>
            </div>
          </div>
        </div>

        {/* Student List */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
            <h3 className="text-gray-900">Team Members</h3>
            <p className="text-sm text-gray-600 mt-1">View and evaluate each student's complete project performance</p>
          </div>

          <div className="divide-y divide-gray-200">
            {students.map((student) => {
              const average = calculateAverage(student.sessions);
              return (
                <div 
                  key={student.studentId}
                  className="p-6 hover:bg-gray-50 transition-colors"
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
                          {student.overallStatus === 'Evaluated' ? (
                            <div className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-sm">
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Evaluated</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-sm">
                              <FileText className="w-3.5 h-3.5" />
                              <span>Pending</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Student ID: {student.studentId}</span>
                          <span>•</span>
                          <span>Sessions: {student.sessions.length}</span>
                          <span>•</span>
                          <span className={`font-medium ${getGradeColor(average)}`}>
                            Average: {average}%
                          </span>
                          {student.finalMark && (
                            <>
                              <span>•</span>
                              <span className={`font-medium ${getGradeColor(student.finalMark)}`}>
                                Final: {student.finalMark}%
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => handleStudentSelect(student.studentId)}
                        className={`px-6 py-2 rounded-lg transition-colors ${
                          student.overallStatus === 'Evaluated'
                            ? 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                        }`}
                      >
                        {student.overallStatus === 'Evaluated' ? 'View Full Evaluation' : 'Evaluate Student'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion Status */}
        {evaluatedCount === students.length ? (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-700" />
              <p className="text-sm text-green-900">
                All students have been evaluated. Final project evaluation is complete.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-yellow-700" />
              <p className="text-sm text-yellow-900">
                {students.length - evaluatedCount} {students.length - evaluatedCount === 1 ? 'student' : 'students'} still need final evaluation
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}