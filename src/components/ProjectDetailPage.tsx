import { GraduationCap, ArrowLeft, User, Users, FileText, CheckCircle, Clock, AlertCircle, Edit } from 'lucide-react';

interface ProjectDetailPageProps {
  projectId: number;
  onBack: () => void;
  onManageSession: (sessionId: number) => void;
}

interface Student {
  name: string;
  studentId: string;
}

interface Session {
  id: number;
  name: string;
  status: 'Completed' | 'In Progress' | 'Not Started' | 'Pending Review';
}

const projectData: Record<number, {
  title: string;
  description: string;
  students: Student[];
  sessions: Session[];
}> = {
  1: {
    title: 'AI-Based Energy Optimisation',
    description: 'This project focuses on designing and implementing an intelligent system to optimise energy usage in smart buildings using data analytics and machine learning techniques. The system will analyze real-time sensor data from IoT devices to provide actionable recommendations for reducing energy consumption while maintaining comfort levels.',
    students: [
      { name: 'Ali Rezaei', studentId: 'S123456' },
      { name: 'Sara Nguyen', studentId: 'S123457' },
      { name: 'John Lee', studentId: 'S123458' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'In Progress' },
      { id: 3, name: 'Planning Phase', status: 'Not Started' },
      { id: 4, name: 'Design Phase', status: 'Not Started' },
      { id: 5, name: 'Development Sprint 1', status: 'Not Started' },
      { id: 6, name: 'Development Sprint 2', status: 'Not Started' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  2: {
    title: 'Smart Traffic Management System',
    description: 'Development of an intelligent traffic management system using computer vision and predictive analytics to optimize traffic flow in urban areas. This project aims to reduce congestion and improve safety through real-time monitoring and adaptive signal control.',
    students: [
      { name: 'Emma Johnson', studentId: 'S123459' },
      { name: 'Liam Chen', studentId: 'S123460' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Pending Review' },
      { id: 3, name: 'Planning Phase', status: 'Not Started' },
      { id: 4, name: 'Design Phase', status: 'Not Started' },
      { id: 5, name: 'Development Sprint 1', status: 'Not Started' },
      { id: 6, name: 'Development Sprint 2', status: 'Not Started' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  3: {
    title: 'Healthcare Appointment Scheduler',
    description: 'A comprehensive scheduling system for healthcare facilities that optimizes appointment booking, reduces wait times, and improves patient experience. The system includes automated reminders, doctor availability management, and integration with electronic health records.',
    students: [
      { name: 'Sophia Williams', studentId: 'S123461' },
      { name: 'Noah Martinez', studentId: 'S123462' },
      { name: 'Olivia Brown', studentId: 'S123463' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'In Progress' },
      { id: 4, name: 'Design Phase', status: 'Not Started' },
      { id: 5, name: 'Development Sprint 1', status: 'Not Started' },
      { id: 6, name: 'Development Sprint 2', status: 'Not Started' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  4: {
    title: 'E-Learning Platform Analytics',
    description: 'An advanced analytics dashboard for e-learning platforms that tracks student engagement, course performance, and learning outcomes. Features include predictive analytics for at-risk students, personalized learning recommendations, and comprehensive reporting tools for educators.',
    students: [
      { name: 'James Wilson', studentId: 'S123464' },
      { name: 'Isabella Garcia', studentId: 'S123465' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'In Progress' },
      { id: 5, name: 'Development Sprint 1', status: 'Not Started' },
      { id: 6, name: 'Development Sprint 2', status: 'Not Started' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  5: {
    title: 'Financial Portfolio Tracker',
    description: 'A real-time financial portfolio management application that helps users track investments, analyze market trends, and receive personalized investment recommendations. Includes risk assessment tools, automated portfolio rebalancing, and integration with major financial APIs.',
    students: [
      { name: 'Ethan Davis', studentId: 'S123466' },
      { name: 'Mia Rodriguez', studentId: 'S123467' },
      { name: 'Lucas Anderson', studentId: 'S123468' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'In Progress' },
      { id: 6, name: 'Development Sprint 2', status: 'Not Started' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  6: {
    title: 'IoT Home Automation System',
    description: 'A comprehensive home automation platform that connects and controls various IoT devices including lighting, climate control, security systems, and appliances. Features voice control integration, energy usage monitoring, and automated scheduling based on user preferences and patterns.',
    students: [
      { name: 'Charlotte Taylor', studentId: 'S123469' },
      { name: 'Alexander Martinez', studentId: 'S123470' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'Completed' },
      { id: 6, name: 'Development Sprint 2', status: 'Pending Review' },
      { id: 7, name: 'Testing Phase', status: 'Not Started' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  7: {
    title: 'Blockchain Supply Chain Tracker',
    description: 'A blockchain-based supply chain management system that provides end-to-end visibility and traceability of products from manufacturer to consumer. Ensures authenticity, reduces fraud, and enables real-time tracking of inventory, shipments, and quality certifications.',
    students: [
      { name: 'Amelia Thompson', studentId: 'S123471' },
      { name: 'Benjamin White', studentId: 'S123472' },
      { name: 'Harper Harris', studentId: 'S123473' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'Completed' },
      { id: 6, name: 'Development Sprint 2', status: 'Completed' },
      { id: 7, name: 'Testing Phase', status: 'In Progress' },
      { id: 8, name: 'Integration', status: 'Not Started' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  8: {
    title: 'Machine Learning Image Recognition',
    description: 'An advanced image recognition system using deep learning and convolutional neural networks to classify and detect objects in images. Applications include medical imaging analysis, quality control in manufacturing, and automated content moderation for social media platforms.',
    students: [
      { name: 'Evelyn Clark', studentId: 'S123474' },
      { name: 'William Lewis', studentId: 'S123475' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'Completed' },
      { id: 6, name: 'Development Sprint 2', status: 'Completed' },
      { id: 7, name: 'Testing Phase', status: 'Completed' },
      { id: 8, name: 'Integration', status: 'Pending Review' },
      { id: 9, name: 'Deployment Preparation', status: 'Not Started' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  9: {
    title: 'Social Media Sentiment Analysis',
    description: 'A natural language processing system that analyzes social media posts to gauge public sentiment towards brands, products, and topics. Provides real-time sentiment tracking, trend identification, and actionable insights for marketing and customer service teams.',
    students: [
      { name: 'Abigail Walker', studentId: 'S123476' },
      { name: 'Michael Hall', studentId: 'S123477' },
      { name: 'Emily Young', studentId: 'S123478' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'Completed' },
      { id: 6, name: 'Development Sprint 2', status: 'Completed' },
      { id: 7, name: 'Testing Phase', status: 'Completed' },
      { id: 8, name: 'Integration', status: 'Completed' },
      { id: 9, name: 'Deployment Preparation', status: 'In Progress' },
      { id: 10, name: 'Final Review', status: 'Not Started' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  },
  10: {
    title: 'Cybersecurity Threat Detection',
    description: 'An intelligent cybersecurity system that uses machine learning to detect and respond to security threats in real-time. Features include anomaly detection, automated threat response, vulnerability assessment, and comprehensive security reporting for enterprise networks.',
    students: [
      { name: 'Daniel King', studentId: 'S123479' },
      { name: 'Sofia Wright', studentId: 'S123480' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'Completed' },
      { id: 3, name: 'Planning Phase', status: 'Completed' },
      { id: 4, name: 'Design Phase', status: 'Completed' },
      { id: 5, name: 'Development Sprint 1', status: 'Completed' },
      { id: 6, name: 'Development Sprint 2', status: 'Completed' },
      { id: 7, name: 'Testing Phase', status: 'Completed' },
      { id: 8, name: 'Integration', status: 'Completed' },
      { id: 9, name: 'Deployment Preparation', status: 'Completed' },
      { id: 10, name: 'Final Review', status: 'Pending Review' },
      { id: 11, name: 'Project Conclusion', status: 'Not Started' }
    ]
  }
};

export function ProjectDetailPage({ projectId, onBack, onManageSession }: ProjectDetailPageProps) {
  const project = projectData[projectId] || projectData[1];

  const getStatusBadge = (status: Session['status']) => {
    switch (status) {
      case 'Completed':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-sm">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Completed</span>
          </div>
        );
      case 'In Progress':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>In Progress</span>
          </div>
        );
      case 'Pending Review':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Pending Review</span>
          </div>
        );
      case 'Not Started':
        return (
          <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 text-gray-700 border border-gray-200 rounded-full text-sm">
            <span>Not Started</span>
          </div>
        );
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
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-2">Project Overview – {project.title}</h2>
          <p className="text-gray-600">Manage sessions and monitor student progress</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Project Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Project Information Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-gray-900 mb-4">Project Information</h3>
              
              {/* Project Title */}
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">Project Title</label>
                <p className="text-gray-900">{project.title}</p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Description</label>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Students Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="text-gray-900">Team Members</h3>
              </div>
              
              <div className="space-y-3">
                {project.students.map((student, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.studentId}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sessions */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-lg">
              <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="text-gray-900">Project Sessions</h3>
              </div>

              {/* Sessions List */}
              <div className="divide-y divide-gray-200">
                {project.sessions.map((session) => (
                  <div 
                    key={session.id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      {/* Session Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <h4 className="text-gray-900">Session {session.id}</h4>
                          {getStatusBadge(session.status)}
                        </div>
                        <p className="text-sm text-gray-600">{session.name}</p>
                      </div>

                      {/* Manage Button */}
                      <button 
                        onClick={() => onManageSession(session.id)}
                        className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                      >
                        Manage Session
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}