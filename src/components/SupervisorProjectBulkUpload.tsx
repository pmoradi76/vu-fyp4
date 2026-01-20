import { GraduationCap, ArrowLeft, Upload, Download, FileSpreadsheet, CheckCircle, XCircle, Users, Calendar, Save } from 'lucide-react';
import { useState } from 'react';

interface SupervisorProjectBulkUploadProps {
  onBack: () => void;
}

interface ParsedProject {
  title: string;
  description: string;
  year: number;
  semester: string;
  block: string;
  students: { id: string; name: string; email: string }[];
  status: 'valid' | 'error';
  errorMessage?: string;
}

export function SupervisorProjectBulkUpload({ onBack }: SupervisorProjectBulkUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedProjects, setParsedProjects] = useState<ParsedProject[]>([]);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      
      // Simulate parsing Excel file
      setTimeout(() => {
        const mockProjects: ParsedProject[] = [
          {
            title: 'AI-Based Energy Optimisation System',
            description: 'Develop an intelligent system to optimize energy consumption in smart buildings using machine learning algorithms.',
            year: 2026,
            semester: 'Semester 1',
            block: 'Block 1',
            students: [
              { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@student.vu.edu.au' },
              { id: 's4400124', name: 'Sara Nguyen', email: 'sara.nguyen@student.vu.edu.au' },
              { id: 's4400125', name: 'John Lee', email: 'john.lee@student.vu.edu.au' }
            ],
            status: 'valid'
          },
          {
            title: 'Smart Traffic Management System',
            description: 'Create a real-time traffic monitoring and optimization system using IoT sensors and predictive analytics.',
            year: 2026,
            semester: 'Semester 1',
            block: 'Block 1',
            students: [
              { id: 's4400126', name: 'Emma Wilson', email: 'emma.wilson@student.vu.edu.au' },
              { id: 's4400127', name: 'James Anderson', email: 'james.anderson@student.vu.edu.au' }
            ],
            status: 'valid'
          },
          {
            title: 'Healthcare Appointment Scheduler',
            description: 'Build an automated scheduling system for healthcare facilities with intelligent conflict resolution.',
            year: 2026,
            semester: 'Semester 1',
            block: 'Block 2',
            students: [
              { id: 's4400128', name: 'Sophia Martinez', email: 'sophia.martinez@student.vu.edu.au' },
              { id: 's4400129', name: 'David Chen', email: 'david.chen@student.vu.edu.au' },
              { id: 's4400130', name: 'Olivia Brown', email: 'olivia.brown@student.vu.edu.au' }
            ],
            status: 'valid'
          }
        ];
        setParsedProjects(mockProjects);
      }, 1000);
    }
  };

  const handleDownloadTemplate = () => {
    // In a real implementation, this would download an actual Excel template
    alert('Template downloaded! The Excel file contains columns for:\n\n- Project Title\n- Description\n- Year\n- Semester\n- Block\n- Student IDs (comma-separated)\n- Student Names (comma-separated)\n- Student Emails (comma-separated)');
  };

  const handleCreateProjects = () => {
    setSaveStatus('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => {
        onBack();
      }, 2000);
    }, 1500);
  };

  const validProjects = parsedProjects.filter(p => p.status === 'valid');
  const errorProjects = parsedProjects.filter(p => p.status === 'error');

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
              <h1 className="text-gray-900">Bulk Upload Projects</h1>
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

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="text-gray-900 mb-3">How to Upload Projects</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>Download the Excel template by clicking the button below</li>
            <li>Fill in your project details, including title, description, and student information</li>
            <li>Upload the completed Excel file</li>
            <li>Review the parsed projects to ensure all data is correct</li>
            <li>Click "Create All Projects" to add them to your dashboard</li>
          </ol>
        </div>

        {/* Download Template */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FileSpreadsheet className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Excel Template</h3>
                <p className="text-sm text-gray-600">Download the template to get started</p>
              </div>
            </div>
            <button
              onClick={handleDownloadTemplate}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Template</span>
            </button>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Upload className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Upload Excel File</h3>
              <p className="text-sm text-gray-600">Select your completed project template</p>
            </div>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-700 mb-1">
                {uploadedFile ? uploadedFile.name : 'Click to upload or drag and drop'}
              </p>
              <p className="text-sm text-gray-500">
                Excel files (.xlsx, .xls, .csv)
              </p>
            </label>
          </div>

          {uploadedFile && !parsedProjects.length && (
            <div className="mt-4 flex items-center justify-center gap-2 text-blue-600">
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">Processing file...</span>
            </div>
          )}
        </div>

        {/* Parsed Projects Preview */}
        {parsedProjects.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">
                Projects Preview ({parsedProjects.length} project{parsedProjects.length !== 1 ? 's' : ''})
              </h3>
              {errorProjects.length > 0 && (
                <span className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded-full">
                  {errorProjects.length} error{errorProjects.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {parsedProjects.map((project, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 ${
                    project.status === 'valid'
                      ? 'border-green-200 bg-green-50'
                      : 'border-red-200 bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      {/* Project Title */}
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-gray-900">{project.title}</h4>
                        {project.status === 'valid' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>

                      {/* Academic Period */}
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">
                          {project.year} • {project.semester} • {project.block}
                        </span>
                      </div>

                      {/* Team Members */}
                      <div className="flex items-start gap-2">
                        <Users className="w-4 h-4 text-gray-500 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-gray-700 mb-1">
                            Team ({project.students.length} student{project.students.length !== 1 ? 's' : ''}):
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.students.map((student) => (
                              <span
                                key={student.id}
                                className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full"
                              >
                                {student.name} ({student.id})
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Error Message */}
                      {project.status === 'error' && project.errorMessage && (
                        <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded text-sm text-red-700">
                          {project.errorMessage}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Create Button */}
            {validProjects.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleCreateProjects}
                  disabled={saveStatus === 'saving'}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                    saveStatus === 'success'
                      ? 'bg-green-600 text-white'
                      : saveStatus === 'saving'
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {saveStatus === 'saving' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating {validProjects.length} Projects...</span>
                    </>
                  ) : saveStatus === 'success' ? (
                    <>
                      <Save className="w-5 h-5" />
                      <span>All Projects Created Successfully!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Create {validProjects.length} Project{validProjects.length !== 1 ? 's' : ''}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
