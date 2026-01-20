import { GraduationCap, ArrowLeft, FileText, Upload, Save, PlayCircle, Activity, CheckCircle, Settings } from 'lucide-react';
import { useState } from 'react';

interface SessionManagementProps {
  projectId: number;
  sessionId: number;
  onBack: () => void;
  onActivityClick: (activity: string) => void;
  onConfigureGuidelines?: () => void;
}

const projectData: Record<number, { title: string }> = {
  1: { title: 'AI-Based Energy Optimisation' },
  2: { title: 'Smart Traffic Management System' },
  3: { title: 'Healthcare Appointment Scheduler' },
  4: { title: 'E-Learning Platform Analytics' },
  5: { title: 'Financial Portfolio Tracker' },
  6: { title: 'IoT Home Automation System' },
  7: { title: 'Blockchain Supply Chain Tracker' },
  8: { title: 'Machine Learning Image Recognition' },
  9: { title: 'Social Media Sentiment Analysis' },
  10: { title: 'Cybersecurity Threat Detection' }
};

const sessionNames: Record<number, string> = {
  1: 'Project Initiation',
  2: 'Requirements Analysis',
  3: 'Planning Phase',
  4: 'Design Phase',
  5: 'Development Sprint 1',
  6: 'Development Sprint 2',
  7: 'Testing Phase',
  8: 'Integration',
  9: 'Deployment Preparation',
  10: 'Final Review',
  11: 'Project Conclusion'
};

export function SessionManagement({ projectId, sessionId, onBack, onActivityClick, onConfigureGuidelines }: SessionManagementProps) {
  const project = projectData[projectId] || projectData[1];
  const sessionName = sessionNames[sessionId] || 'Session';
  
  const [guidelines, setGuidelines] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveGuidelines = () => {
    setIsSaving(true);
    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      alert('Guidelines saved successfully!');
    }, 500);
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
              <span>Back to Project</span>
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h2 className="text-gray-900 mb-2">Session {sessionId} – Supervisor Management</h2>
          <div className="flex items-center gap-2 text-gray-600">
            <FileText className="w-4 h-4" />
            <p>{project.title}</p>
            <span className="text-gray-400">•</span>
            <p>{sessionName}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Guidelines */}
          <div className="lg:col-span-2 space-y-6">
            {/* Session Guidelines */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="mb-4">
                <h3 className="text-gray-900 mb-1">Session Guidelines (Visible to All Students)</h3>
                <p className="text-sm text-gray-600">Provide clear objectives, expectations, and assessment criteria for this session.</p>
              </div>

              {/* Text Area */}
              <div className="mb-6">
                <label className="block text-sm text-gray-700 mb-2">Guidelines Content</label>
                <textarea
                  value={guidelines}
                  onChange={(e) => setGuidelines(e.target.value)}
                  placeholder="Enter session objectives, expectations, and assessment guidance.&#10;&#10;Example:&#10;• Define the key objectives for this session&#10;• Outline specific deliverables expected from students&#10;• Provide assessment criteria and grading rubrics&#10;• Include any important deadlines or milestones&#10;• Add references to relevant course materials"
                  className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <p className="text-sm text-gray-500 mt-2">Students will see these guidelines when they access this session.</p>
              </div>

              {/* File Upload Section */}
              <div className="border-t border-gray-200 pt-6">
                <label className="block text-sm text-gray-700 mb-3">Upload Supporting Materials</label>
                <p className="text-sm text-gray-600 mb-4">Upload reference documents, templates, or resources (PDF, DOCX, XLSX)</p>
                
                {/* Upload Button */}
                <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Choose Files</span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.docx,.xlsx,.doc,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* Uploaded Files List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {uploadedFiles.map((file, index) => (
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
                        <button
                          onClick={() => handleRemoveFile(index)}
                          className="text-sm text-red-600 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Save Button */}
              <div className="border-t border-gray-200 mt-6 pt-6">
                <button
                  onClick={handleSaveGuidelines}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Saving...' : 'Save Guidelines'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Session Activities */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-6 space-y-6">
              {/* Configure Guidelines Button */}
              {onConfigureGuidelines && (
                <div>
                  <button
                    onClick={onConfigureGuidelines}
                    className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    <Settings className="w-5 h-5" />
                    <span className="font-medium">Configure Session Guidelines</span>
                  </button>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Set requirements & upload files for students
                  </p>
                </div>
              )}
              
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-gray-900 mb-4">Session Activities</h3>
                <p className="text-sm text-gray-600 mb-6">Review and manage student submissions for each activity.</p>

                <div className="space-y-3">
                  {/* Session Planning */}
                  <button 
                    onClick={() => onActivityClick('Session Planning')}
                    className="w-full flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center group-hover:bg-green-700 transition-colors">
                      <PlayCircle className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-gray-900">Session Planning</p>
                      <p className="text-xs text-gray-600">Initial planning & setup</p>
                    </div>
                  </button>

                  {/* Session Progress Update */}
                  <button 
                    onClick={() => onActivityClick('Session Progress Update')}
                    className="w-full flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-gray-900">Session Progress Update</p>
                      <p className="text-xs text-gray-600">Progress review & updates</p>
                    </div>
                  </button>

                  {/* Session Report */}
                  <button 
                    onClick={() => onActivityClick('Session Report')}
                    className="w-full flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-gray-900">Session Report</p>
                      <p className="text-xs text-gray-600">Final submission & reflection</p>
                    </div>
                  </button>
                </div>

                {/* Info Box */}
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <p className="text-sm text-gray-700">
                    Click on any activity to view student submissions and provide feedback.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}