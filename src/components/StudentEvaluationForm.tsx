import { GraduationCap, ArrowLeft, User, FileText, Sparkles, Save, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface StudentEvaluationFormProps {
  projectId: number;
  sessionId: number;
  studentId: string;
  onBack: () => void;
}

interface ActivitySubmission {
  activityName: string;
  finalSubmissionText: string;
  uploadedFiles: { name: string; size: number }[];
  submittedDate: string;
  rounds: number;
  status: 'Approved';
}

interface StudentData {
  studentId: string;
  studentName: string;
  activities: ActivitySubmission[];
  currentEvaluation?: {
    feedback: string;
    mark: number;
    evaluatedDate: string;
  };
}

const projectData: Record<number, { title: string }> = {
  1: { title: 'AI-Based Energy Optimisation' }
};

const sessionNames: Record<number, string> = {
  1: 'Project Initiation',
  2: 'Requirements Analysis',
  3: 'Planning Phase',
  4: 'Design Phase'
};

// Mock student evaluation data for Session 1 (completed)
const mockStudentData: Record<number, Record<number, Record<string, StudentData>>> = {
  1: {
    1: {
      'S123456': {
        studentId: 'S123456',
        studentName: 'Ali Rezaei',
        activities: [
          {
            activityName: 'Session Start',
            finalSubmissionText: 'Updated based on feedback: I have refined my research plan with specific focus on LSTM and Random Forest algorithms for energy prediction. Timeline breakdown:\n- Week 1-2: Literature review and dataset selection\n- Week 3: Data preprocessing\n- Week 4: Initial model development\n\nRisk Assessment:\n- Data quality issues - Mitigation: Have backup datasets\n- Algorithm complexity - Mitigation: Start with simpler models\n- Time constraints - Mitigation: Prioritize core features\n\nI have identified three key datasets: UCI ML Energy Dataset, Kaggle Smart Building Data, and the Building Data Genome Project. All datasets include hourly energy consumption patterns with environmental factors.',
            uploadedFiles: [
              { name: 'revised_research_plan_v2.pdf', size: 312000 },
              { name: 'timeline_detailed.xlsx', size: 89000 }
            ],
            submittedDate: '2025-12-10',
            rounds: 2,
            status: 'Approved'
          },
          {
            activityName: 'Session Mid-Point',
            finalSubmissionText: 'Progress update: I have completed the literature review covering 15 recent papers (2023-2024) on ML applications in energy optimization. Key findings:\n\n1. LSTM networks show 15-20% better accuracy than traditional methods for time-series energy prediction\n2. Hybrid models combining LSTM with attention mechanisms achieve state-of-the-art results\n3. Feature engineering focusing on temporal patterns is crucial\n\nDataset Selection: Selected UCI ML Energy Dataset (4.5 million records, 3 years of data)\n\nData Preprocessing Progress:\n- Cleaned 98.7% of records (removed outliers and null values)\n- Created derived features: hour of day, day of week, season indicators\n- Normalized all numerical features using StandardScaler\n- Split data: 70% training, 15% validation, 15% test\n\nChallenges Encountered:\n- Missing data for weekends in some buildings\n- Seasonal variations more complex than anticipated\n\nNext Steps:\n- Begin baseline model implementation\n- Establish evaluation metrics (RMSE, MAE, R²)',
            uploadedFiles: [
              { name: 'progress_report.pdf', size: 289000 },
              { name: 'literature_review_summary.pdf', size: 445000 },
              { name: 'data_preprocessing_notebook.pdf', size: 523000 }
            ],
            submittedDate: '2025-12-13',
            rounds: 1,
            status: 'Approved'
          },
          {
            activityName: 'Session End',
            finalSubmissionText: 'Session completion report:\n\nAccomplishments:\n✓ Completed comprehensive literature review (15 papers analyzed)\n✓ Successfully selected and preprocessed UCI ML Energy Dataset\n✓ Established clear project direction with LSTM-based approach\n✓ Created detailed timeline and risk management plan\n✓ Set up complete development environment with required libraries\n\nTechnical Achievements:\n- Preprocessed 4.5M records with 98.7% data quality\n- Implemented feature engineering pipeline\n- Created data visualization dashboard for initial exploratory analysis\n- Documented all preprocessing steps for reproducibility\n\nLearning Outcomes:\n- Deepened understanding of time-series analysis techniques\n- Gained practical experience with large-scale data preprocessing\n- Learned to identify and handle real-world data quality issues\n- Improved project planning and risk assessment skills\n\nReflection:\nThis session exceeded my initial expectations. The structured approach helped me stay organized and the supervisor feedback was invaluable in refining my research direction. The most challenging aspect was handling missing weekend data, which taught me the importance of data quality assessment before diving into modeling.\n\nReadiness for Next Session:\nI am well-prepared to begin the development phase with a solid foundation in both theory and practical data handling. All tools are set up and the dataset is ready for model training.',
            uploadedFiles: [
              { name: 'session_completion_report.pdf', size: 678000 },
              { name: 'data_visualization_dashboard.pdf', size: 234000 }
            ],
            submittedDate: '2025-12-15',
            rounds: 1,
            status: 'Approved'
          }
        ],
        currentEvaluation: {
          feedback: 'Ali has demonstrated excellent work throughout Session 1. His research planning was thorough and well-structured, showing clear understanding of the project requirements.\n\nStrengths:\n• Comprehensive literature review covering recent developments\n• Strong technical execution in data preprocessing (98.7% data quality)\n• Excellent documentation and reproducibility practices\n• Proactive risk assessment and mitigation planning\n• Clear evidence of learning and reflection\n\nAreas of Excellence:\n• Successfully processed 4.5 million records efficiently\n• Created valuable feature engineering pipeline\n• Demonstrated initiative by creating visualization dashboard\n• Strong written communication in all submissions\n\nAreas for Growth:\n• Could explore more diverse ML algorithms beyond LSTM\n• Consider ensemble methods for comparison\n\nOverall Assessment:\nAli has shown exceptional performance in this session, meeting all objectives with high quality work. His systematic approach and attention to detail position him well for the development phase.',
          mark: 92,
          evaluatedDate: '2025-12-15'
        }
      },
      'S123457': {
        studentId: 'S123457',
        studentName: 'Sara Nguyen',
        activities: [
          {
            activityName: 'Session Start',
            finalSubmissionText: 'Updated approach based on feedback:\n\nSpecific sensors to explore:\n- DHT22 for temperature/humidity monitoring\n- ACS712 for current sensing and power measurement\n- BH1750 for ambient light level detection\n- PIR sensors for occupancy detection\n\nData Architecture:\n- Data format: JSON messages via MQTT protocol\n- Message broker: Mosquitto MQTT broker\n- Integration platform: Node-RED for visual data flow management\n- Database: InfluxDB for time-series storage\n\nEdge Computing Strategy:\n- Raspberry Pi 4 devices at building locations for local processing\n- Edge analytics to reduce cloud bandwidth requirements\n- Real-time alerting for anomaly detection\n\nI have researched similar implementations and created a detailed architecture diagram showing data flow from sensors to cloud storage.',
            uploadedFiles: [
              { name: 'iot_research_v2.pdf', size: 256000 },
              { name: 'sensor_specifications.pdf', size: 145000 },
              { name: 'architecture_diagram.pdf', size: 198000 }
            ],
            submittedDate: '2025-12-12',
            rounds: 2,
            status: 'Approved'
          },
          {
            activityName: 'Session Mid-Point',
            finalSubmissionText: 'Progress update on IoT integration:\n\nResearch Completed:\n- Analyzed 8 research papers on IoT sensor integration\n- Studied 5 real-world smart building implementations\n- Compared 3 different communication protocols (MQTT, CoAP, HTTP)\n\nTechnical Decisions:\n- Selected MQTT for its lightweight nature and pub/sub model\n- Chose InfluxDB for efficient time-series data storage\n- Decided on 5-minute sampling intervals for most sensors\n\nPrototype Development:\n- Set up local MQTT broker on development machine\n- Configured Node-RED flows for data ingestion\n- Created sample sensor simulation scripts\n- Tested end-to-end data pipeline with simulated data\n\nChallenges:\n- Understanding optimal sampling rates for different sensor types\n- Balancing real-time requirements with system overhead\n- Managing different data formats from various sensors\n\nNext Phase:\n- Integrate actual hardware sensors\n- Implement data validation and quality checks\n- Develop monitoring dashboard',
            uploadedFiles: [
              { name: 'iot_progress_report.pdf', size: 334000 },
              { name: 'nodered_flows.json', size: 23000 }
            ],
            submittedDate: '2025-12-14',
            rounds: 1,
            status: 'Approved'
          },
          {
            activityName: 'Session End',
            finalSubmissionText: 'Session 1 Completion Summary:\n\nKey Achievements:\n✓ Comprehensive IoT sensor research and selection\n✓ Designed complete data architecture for sensor integration\n✓ Successfully prototyped data pipeline with Node-RED\n✓ Evaluated and selected appropriate communication protocols\n✓ Created detailed technical documentation\n\nTechnical Milestones:\n- Functional MQTT-based data ingestion system\n- Sensor simulation scripts for testing\n- Data flow architecture diagram\n- Protocol comparison analysis\n\nSkills Developed:\n- IoT system architecture design\n- MQTT protocol implementation\n- Node-RED visual programming\n- Time-series database configuration\n- Edge computing concepts\n\nChallenges Overcome:\nInitially struggled with choosing the right sampling rates, but through research and testing found that 5-minute intervals provide good balance between data granularity and system load for most environmental sensors, while power sensors benefit from 1-minute sampling.\n\nReflections:\nThis session gave me hands-on experience with IoT technologies that were previously only theoretical. The iterative feedback process helped me refine my technical approach. I particularly enjoyed the system design aspect and seeing the prototype come together.\n\nPreparation for Next Session:\nThe foundation is solid for scaling up to real hardware sensors and integrating with the ML models. I have a clear plan for hardware procurement and testing.',
            uploadedFiles: [
              { name: 'session1_final_report.pdf', size: 567000 },
              { name: 'prototype_demo_video.mp4', size: 12450000 }
            ],
            submittedDate: '2025-12-15',
            rounds: 2,
            status: 'Approved'
          }
        ]
      },
      'S123458': {
        studentId: 'S123458',
        studentName: 'John Lee',
        activities: [
          {
            activityName: 'Session Start',
            finalSubmissionText: 'Revised cloud infrastructure plan:\n\nCloud Platform Comparison:\n1. AWS IoT Core + Lambda + S3\n   Pros: Mature ecosystem, excellent documentation\n   Cons: Complex pricing model\n\n2. Azure IoT Hub + Functions + Blob Storage\n   Pros: Good integration with Microsoft tools\n   Cons: Steeper learning curve\n\n3. Google Cloud IoT Core + Cloud Functions + BigQuery\n   Pros: Strong analytics capabilities\n   Cons: Smaller community support\n\nRecommended Choice: AWS IoT Core\n- Best documentation and community support\n- Reliable at scale\n- Good free tier for initial development\n\nML Framework Selection:\n- Primary: TensorFlow/Keras for LSTM implementation\n- Secondary: scikit-learn for baseline models\n- Experimentation: PyTorch for research comparisons\n\nInfrastructure Plan:\n- Development: Local machines + GitHub for version control\n- Training: AWS EC2 GPU instances (p3.2xlarge)\n- Deployment: AWS Lambda for inference\n- Monitoring: CloudWatch + custom dashboards',
            uploadedFiles: [
              { name: 'cloud_platform_analysis.pdf', size: 298000 },
              { name: 'infrastructure_cost_estimates.xlsx', size: 67000 }
            ],
            submittedDate: '2025-12-11',
            rounds: 2,
            status: 'Approved'
          },
          {
            activityName: 'Session Mid-Point',
            finalSubmissionText: 'Infrastructure setup progress:\n\nCompleted Tasks:\n✓ Created AWS account and configured IAM roles\n✓ Set up EC2 development environment\n✓ Configured S3 buckets for data storage\n✓ Established GitHub repository with proper structure\n✓ Installed all required ML frameworks and dependencies\n✓ Created Docker containers for reproducible environments\n\nTechnical Environment:\n- Python 3.9 with virtual environments\n- TensorFlow 2.14, Keras, scikit-learn\n- Jupyter notebooks for experimentation\n- MLflow for experiment tracking\n- Git LFS for large file management\n\nCI/CD Pipeline:\n- GitHub Actions for automated testing\n- Code quality checks with pylint\n- Automated deployment scripts\n\nCost Management:\n- Set up billing alerts at $50, $100, $150 thresholds\n- Using spot instances for training to reduce costs\n- Estimated monthly cost: $80-120 during development\n\nDocumentation:\n- Created comprehensive setup guide\n- Documented all API keys and credentials (securely)\n- Environment setup scripts for team members\n\nChallenges:\n- Configuring GPU drivers on EC2 took longer than expected\n- Understanding AWS IAM permissions was complex initially',
            uploadedFiles: [
              { name: 'infrastructure_report.pdf', size: 389000 },
              { name: 'setup_guide.pdf', size: 156000 }
            ],
            submittedDate: '2025-12-14',
            rounds: 1,
            status: 'Approved'
          },
          {
            activityName: 'Session End',
            finalSubmissionText: 'Session 1 Infrastructure Summary:\n\nMajor Accomplishments:\n✓ Complete cloud infrastructure setup on AWS\n✓ Development environment configured and tested\n✓ Version control and CI/CD pipeline operational\n✓ Cost monitoring and management systems in place\n✓ Comprehensive documentation for team collaboration\n\nInfrastructure Highlights:\n- Fully functional AWS environment with proper security\n- Reproducible development setup using Docker\n- Automated testing and deployment pipelines\n- Cost-effective resource utilization strategy\n\nTechnical Skills Acquired:\n- AWS cloud services (EC2, S3, IAM, CloudWatch)\n- Docker containerization\n- CI/CD pipeline configuration\n- Infrastructure-as-code principles\n- Cloud cost optimization\n\nTeam Impact:\nCreated setup guides that allowed other team members to get their environments running in under 2 hours, compared to the 8+ hours it took me initially. This documentation will save significant time.\n\nLessons Learned:\nCloud infrastructure is more complex than anticipated, especially security and IAM configuration. However, investing time upfront in proper setup pays dividends later. The importance of cost monitoring cannot be overstated - I nearly exceeded budget before implementing alerts.\n\nReadiness Assessment:\nThe infrastructure is production-ready for the development phase. All team members have access, testing frameworks are in place, and we can begin model development immediately.\n\nNext Session Goals:\n- Optimize infrastructure for ML training workloads\n- Implement data pipeline automation\n- Set up model registry for version control',
            uploadedFiles: [
              { name: 'infrastructure_final_report.pdf', size: 612000 },
              { name: 'cost_analysis_month1.pdf', size: 89000 },
              { name: 'team_setup_guide.pdf', size: 234000 }
            ],
            submittedDate: '2025-12-15',
            rounds: 1,
            status: 'Approved'
          }
        ]
      }
    }
  }
};

export function StudentEvaluationForm({ projectId, sessionId, studentId, onBack }: StudentEvaluationFormProps) {
  const project = projectData[projectId] || projectData[1];
  const sessionName = sessionNames[sessionId] || 'Session';
  const studentData = mockStudentData[projectId]?.[sessionId]?.[studentId];

  const [expandedActivities, setExpandedActivities] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState(studentData?.currentEvaluation?.feedback || '');
  const [mark, setMark] = useState(studentData?.currentEvaluation?.mark || 0);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const toggleActivity = (activityName: string) => {
    setExpandedActivities(prev => ({
      ...prev,
      [activityName]: !prev[activityName]
    }));
  };

  const handleGenerateAIEvaluation = () => {
    setIsGeneratingAI(true);
    
    setTimeout(() => {
      let generatedFeedback = '';
      let suggestedMark = 0;

      // Generate evaluation based on student
      if (studentId === 'S123456') {
        generatedFeedback = `${studentData?.studentName} has demonstrated excellent work throughout Session 1. His research planning was thorough and well-structured, showing clear understanding of the project requirements.

Strengths:
• Comprehensive literature review covering recent developments (15 papers analyzed)
• Strong technical execution in data preprocessing (98.7% data quality from 4.5M records)
• Excellent documentation and reproducibility practices
• Proactive risk assessment and mitigation planning
• Clear evidence of learning and reflection in all submissions
• Created additional value through data visualization dashboard

Areas of Excellence:
• Successfully processed large-scale dataset (4.5 million records) efficiently
• Implemented robust feature engineering pipeline
• Demonstrated initiative beyond requirements
• Strong written communication and structured thinking
• Thorough response to feedback with meaningful improvements

Technical Competency:
• Advanced understanding of LSTM and ML algorithms
• Proficient in data preprocessing techniques
• Strong grasp of time-series analysis concepts
• Appropriate tool selection and usage

Areas for Growth:
• Could explore more diverse ML algorithms beyond LSTM for comparison
• Consider ensemble methods in future phases
• Opportunity to investigate transfer learning approaches

Overall Assessment:
${studentData?.studentName} has shown exceptional performance in this session, meeting all objectives with high quality work. His systematic approach, attention to detail, and proactive learning position him excellently for the development phase. The quality of work consistently exceeded expectations.

Recommended Mark: 92/100`;
        suggestedMark = 92;
      } else if (studentId === 'S123457') {
        generatedFeedback = `${studentData?.studentName} has delivered strong work in Session 1, demonstrating solid understanding of IoT integration concepts and practical implementation skills.

Strengths:
• Comprehensive IoT sensor research with clear technical decisions
• Successful prototype implementation using Node-RED and MQTT
• Good understanding of communication protocols and trade-offs
• Practical approach to edge computing integration
• Strong response to feedback with detailed revisions
• Effective problem-solving with sampling rate challenges

Technical Achievements:
• Functional MQTT-based data ingestion system
• Well-designed architecture with clear documentation
• Appropriate sensor selection with justified rationale
• Successful prototype development demonstrating feasibility

Areas of Competency:
• IoT system architecture and design principles
• Protocol selection and implementation (MQTT)
• Visual programming with Node-RED
• Database selection for time-series data
• Edge computing concepts and application

Areas for Development:
• Could benefit from more quantitative analysis in protocol comparison
• Security considerations could be more prominent
• Consider scalability testing in future iterations

Collaboration and Communication:
• Clear documentation suitable for team collaboration
• Good reflection on challenges and solutions
• Effective use of diagrams and visual aids

Overall Assessment:
${studentData?.studentName} has performed well in this session, successfully completing all required activities with good technical depth. The prototype demonstrates practical skills, and the iterative improvement shows good learning capacity. Ready to proceed to next phase with solid foundation.

Recommended Mark: 84/100`;
        suggestedMark = 84;
      } else if (studentId === 'S123458') {
        generatedFeedback = `${studentData?.studentName} has delivered solid work in Session 1, focusing effectively on infrastructure setup and team enablement.

Strengths:
• Comprehensive cloud platform comparison with justified selection
• Complete infrastructure setup with proper security practices
• Excellent team-focused documentation and setup guides
• Proactive cost management and monitoring implementation
• Strong understanding of DevOps practices (CI/CD, Docker)
• Created significant value through comprehensive setup documentation

Technical Accomplishments:
• Fully functional AWS infrastructure with security best practices
• Reproducible development environments using Docker
• Operational CI/CD pipeline with automated testing
• Cost-effective resource utilization strategy
• Proper version control and collaboration tools

Infrastructure Design:
• Appropriate platform selection (AWS) with clear rationale
• Well-planned resource allocation
• Good security awareness (IAM, access control)
• Effective monitoring and alerting systems

Team Enablement:
• Outstanding documentation reducing setup time from 8+ hours to under 2 hours
• Clear guides benefit entire team
• Proactive sharing of lessons learned

Areas for Development:
• Could include more performance benchmarking in infrastructure choices
• Consider multi-cloud or hybrid scenarios for resilience
• Disaster recovery planning could be more detailed

Professional Skills:
• Strong project management awareness
• Good cost consciousness and business thinking
• Effective technical writing for team collaboration

Overall Assessment:
${studentData?.studentName} has performed well in this session with a practical focus on foundational infrastructure. The emphasis on team enablement and documentation demonstrates mature professional thinking. The infrastructure is ready for development phase, achieving all session objectives.

Recommended Mark: 86/100`;
        suggestedMark = 86;
      }

      setFeedback(generatedFeedback);
      setMark(suggestedMark);
      setIsGeneratingAI(false);
    }, 2000);
  };

  const handleSaveEvaluation = () => {
    if (!feedback.trim()) {
      alert('Please provide evaluation feedback.');
      return;
    }
    if (mark < 0 || mark > 100) {
      alert('Mark must be between 0 and 100.');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Evaluation saved successfully!');
    }, 500);
  };

  if (!studentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Student data not found</p>
      </div>
    );
  }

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
              <span>Back to Overview</span>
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
              <h2 className="text-gray-900">Evaluate {studentData.studentName}</h2>
              <p className="text-gray-600">Session {sessionId}: {sessionName} • Student ID: {studentData.studentId}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Session Activities */}
          <div className="lg:col-span-2 space-y-6">
            {/* Activities Overview */}
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
                <h3 className="text-gray-900">Session Activities</h3>
                <p className="text-sm text-gray-600 mt-1">Review all submitted work for this session</p>
              </div>

              <div className="p-6 space-y-4">
                {studentData.activities.map((activity, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleActivity(activity.activityName)}
                      className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-gray-900">{activity.activityName}</p>
                          <p className="text-sm text-gray-600">
                            Approved after {activity.rounds} {activity.rounds === 1 ? 'round' : 'rounds'} • {activity.submittedDate}
                          </p>
                        </div>
                      </div>
                      {expandedActivities[activity.activityName] ? (
                        <ChevronUp className="w-5 h-5 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600" />
                      )}
                    </button>

                    {expandedActivities[activity.activityName] && (
                      <div className="p-6 bg-white border-t border-gray-200 space-y-4">
                        <div>
                          <label className="block text-sm text-gray-700 mb-2">Final Submission</label>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                              {activity.finalSubmissionText}
                            </p>
                          </div>
                        </div>

                        {activity.uploadedFiles.length > 0 && (
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Uploaded Files</label>
                            <div className="space-y-2">
                              {activity.uploadedFiles.map((file, fileIndex) => (
                                <div
                                  key={fileIndex}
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
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Evaluation Form */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Generate Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
              <div className="mb-6">
                <h3 className="text-gray-900 mb-2">Session Evaluation</h3>
                <p className="text-sm text-gray-600">Generate comprehensive feedback based on all activities</p>
              </div>

              {/* AI Generate Button */}
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3 mb-3">
                  <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-900">
                    AI will analyze all submissions and generate comprehensive feedback with a suggested mark.
                  </p>
                </div>
                <button
                  onClick={handleGenerateAIEvaluation}
                  disabled={isGeneratingAI}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isGeneratingAI ? 'Generating...' : 'Generate AI Evaluation'}</span>
                </button>
              </div>

              {/* Mark Input */}
              <div className="mb-4">
                <label className="block text-sm text-gray-700 mb-2">Mark (out of 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={mark}
                  onChange={(e) => setMark(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0-100"
                />
              </div>

              {/* Mark Visual Indicator */}
              {mark > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Grade:</span>
                    <span className={`font-medium ${
                      mark >= 90 ? 'text-green-600' :
                      mark >= 80 ? 'text-blue-600' :
                      mark >= 70 ? 'text-yellow-600' :
                      mark >= 60 ? 'text-orange-600' :
                      'text-red-600'
                    }`}>
                      {mark >= 90 ? 'Outstanding (A+)' :
                       mark >= 85 ? 'Excellent (A)' :
                       mark >= 80 ? 'Very Good (A-)' :
                       mark >= 75 ? 'Good (B+)' :
                       mark >= 70 ? 'Good (B)' :
                       mark >= 65 ? 'Satisfactory (C+)' :
                       mark >= 60 ? 'Satisfactory (C)' :
                       'Needs Improvement'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        mark >= 90 ? 'bg-green-600' :
                        mark >= 80 ? 'bg-blue-600' :
                        mark >= 70 ? 'bg-yellow-600' :
                        mark >= 60 ? 'bg-orange-600' :
                        'bg-red-600'
                      }`}
                      style={{ width: `${mark}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Feedback Text Area */}
              <div className="mb-6">
                <label className="block text-sm text-gray-700 mb-2">Evaluation Feedback</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Enter comprehensive evaluation feedback covering all session activities, strengths, areas for improvement, and overall assessment..."
                  className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                />
              </div>

              {/* Save Button */}
              <button
                onClick={handleSaveEvaluation}
                disabled={isSaving || !feedback.trim() || mark === 0}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 active:bg-green-800 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Evaluation'}</span>
              </button>

              {studentData.currentEvaluation && (
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Last evaluated: {studentData.currentEvaluation.evaluatedDate}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
