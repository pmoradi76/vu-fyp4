import { GraduationCap, ArrowLeft, Clock, Tag, FileText, Download, CheckCircle } from 'lucide-react';
import { ActivityCard } from './ActivityCard';

interface SessionOverviewProps {
  sessionId: number;
  onBack: () => void;
  onActivityClick: (sessionId: number, activityTitle: string) => void;
}

interface SupervisorFile {
  name: string;
  type: string;
  size: string;
}

const sessionData: Record<number, { title: string; guidelines: string; files?: SupervisorFile[] }> = {
  1: {
    title: 'Introduction & Planning',
    guidelines: 'In this session, students are expected to understand the project scope and create an initial plan. Focus on team formation, role assignment, and establishing communication channels. Please review the attached project specification document and sample timeline template to guide your planning activities.',
    files: [
      { name: 'Project_Specification_2025.pdf', type: 'PDF Document', size: '2.4 MB' },
      { name: 'Timeline_Template.xlsx', type: 'Excel Spreadsheet', size: '156 KB' },
    ]
  },
  2: {
    title: 'Requirements Analysis',
    guidelines: 'In this session, students should gather and document all project requirements. Focus on stakeholder needs, functional requirements, and constraint identification. Use the provided requirements template to structure your documentation.',
    files: [
      { name: 'Requirements_Template.docx', type: 'Word Document', size: '89 KB' },
    ]
  },
  3: {
    title: 'Assessment 1',
    guidelines: 'This is a formal assessment session. Students must submit their initial project proposal and requirements documentation. Ensure all deliverables are complete and well-structured. Review the assessment rubric to understand how your work will be evaluated.',
    files: [
      { name: 'Assessment_1_Rubric.pdf', type: 'PDF Document', size: '445 KB' },
      { name: 'Submission_Checklist.pdf', type: 'PDF Document', size: '198 KB' },
    ]
  },
  4: {
    title: 'Design Phase',
    guidelines: 'In this session, students are expected to design the system architecture and define key components. Focus on clarity, justification of design choices, and alignment with project objectives. The attached architecture examples and design patterns guide will help you make informed decisions.',
    files: [
      { name: 'Architecture_Examples.pdf', type: 'PDF Document', size: '3.2 MB' },
      { name: 'Design_Patterns_Guide.pdf', type: 'PDF Document', size: '1.8 MB' },
    ]
  },
  5: {
    title: 'Implementation',
    guidelines: 'In this session, students begin coding and building the system. Focus on following the design specifications, maintaining code quality, and regular progress updates. Reference the coding standards document and sample dataset provided.',
    files: [
      { name: 'Coding_Standards.pdf', type: 'PDF Document', size: '567 KB' },
      { name: 'Sample_Energy_Data.csv', type: 'CSV Data File', size: '4.7 MB' },
      { name: 'API_Documentation.pdf', type: 'PDF Document', size: '1.2 MB' },
    ]
  },
  6: {
    title: 'Testing',
    guidelines: 'In this session, students develop and execute test cases for their system. Focus on comprehensive coverage, bug identification, and documentation of test results.',
    files: [
      { name: 'Test_Case_Template.xlsx', type: 'Excel Spreadsheet', size: '234 KB' },
    ]
  },
  7: {
    title: 'Refinement',
    guidelines: 'In this session, students improve their system based on testing feedback. Focus on bug fixes, performance optimization, and user experience enhancements.',
  },
  8: {
    title: 'Assessment 2',
    guidelines: 'This is a formal assessment session. Students must submit their working prototype and testing documentation. Demonstrate functionality and address any technical challenges encountered.',
    files: [
      { name: 'Assessment_2_Rubric.pdf', type: 'PDF Document', size: '512 KB' },
    ]
  },
  9: {
    title: 'Integration',
    guidelines: 'In this session, students integrate all system components and ensure seamless operation. Focus on resolving integration issues and validating end-to-end functionality.',
  },
  10: {
    title: 'Final Improvements',
    guidelines: 'In this session, students polish the final product and prepare for submission. Focus on documentation completion, user guides, and final testing.',
    files: [
      { name: 'Documentation_Template.docx', type: 'Word Document', size: '156 KB' },
      { name: 'User_Guide_Example.pdf', type: 'PDF Document', size: '2.1 MB' },
    ]
  },
  11: {
    title: 'Final Assessment',
    guidelines: 'This is the final assessment session. Students must submit the complete project with all documentation. Present the final system and demonstrate all features and capabilities.',
    files: [
      { name: 'Final_Assessment_Rubric.pdf', type: 'PDF Document', size: '678 KB' },
      { name: 'Presentation_Guidelines.pdf', type: 'PDF Document', size: '423 KB' },
    ]
  },
};

const activities = [
  {
    id: 1,
    title: 'Session Planning',
    subtitle: 'Planning and task allocation',
    description: 'Set objectives for this session and assign tasks to team members.',
    status: 'Not Started' as const,
  },
  {
    id: 2,
    title: 'Session Progress Update',
    subtitle: 'Progress review',
    description: 'Review progress made and address any blockers or challenges.',
    status: 'Not Started' as const,
  },
  {
    id: 3,
    title: 'Session Report',
    subtitle: 'Reflection and outcomes',
    description: 'Document what was achieved and plan next steps.',
    status: 'Not Started' as const,
  },
];

export function SessionOverview({ sessionId, onBack, onActivityClick }: SessionOverviewProps) {
  const session = sessionData[sessionId] || sessionData[4];
  
  // Check if session is completed (only Session 1 for now)
  const isSessionCompleted = sessionId === 1;
  
  const handleDownload = (fileName: string) => {
    // Simulate file download
    console.log(`Downloading file: ${fileName}`);
    // In a real application, this would trigger an actual file download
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
            <span>Back to Dashboard</span>
          </button>
        </div>
      </header>

      {/* Session Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-4">Session {sessionId} – {session.title}</h2>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-5 h-5 text-gray-500" />
              <span>4 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-gray-500" />
              <span className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-sm">
                Working Session
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="space-y-8">
          {/* Supervisor Guidelines Section */}
          <section>
            <h3 className="text-gray-900 mb-4">Supervisor Guidelines</h3>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-4">
                <p className="text-gray-700 leading-relaxed">
                  {session.guidelines}
                </p>
              </div>
              
              {/* Attached Files */}
              {session.files && session.files.length > 0 && (
                <div>
                  <h4 className="text-gray-900 mb-3">Attached Resources</h4>
                  <div className="space-y-2">
                    {session.files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-gray-900">{file.name}</p>
                            <p className="text-sm text-gray-600">{file.type} • {file.size}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDownload(file.name)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Session Activities Section */}
          <section>
            <h3 className="text-gray-900 mb-4">Session Activities</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activities.map((activity) => (
                <ActivityCard 
                  key={activity.id} 
                  activity={activity} 
                  onOpen={() => onActivityClick(sessionId, activity.title)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}