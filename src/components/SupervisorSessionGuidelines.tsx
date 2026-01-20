import { GraduationCap, ArrowLeft, FileText, Upload, Save, Settings, X, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface SupervisorSessionGuidelinesProps {
  projectId: number;
  sessionNumber: number;
  sessionTitle: string;
  onBack: () => void;
}

export function SupervisorSessionGuidelines({ 
  projectId, 
  sessionNumber, 
  sessionTitle, 
  onBack 
}: SupervisorSessionGuidelinesProps) {
  const [requirements, setRequirements] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: number }[]>([]);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const MAX_FILES = 5;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const remainingSlots = MAX_FILES - uploadedFiles.length;
      
      if (newFiles.length > remainingSlots) {
        alert(`You can only upload ${MAX_FILES} files total. You have ${remainingSlots} slots remaining.`);
        return;
      }

      const filesWithMetadata = newFiles.map(file => ({
        name: file.name,
        size: file.size
      }));
      
      setUploadedFiles(prev => [...prev, ...filesWithMetadata]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    setSaveStatus('saving');
    
    // In real app: POST /api/supervisor/session-guidelines
    // Body: { projectId, sessionNumber, requirements, files }
    
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus('idle');
        onBack();
      }, 1500);
    }, 1000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Session {sessionNumber} Guidelines</h1>
              <p className="text-sm text-gray-600">{sessionTitle}</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-blue-900 mb-1">Session Guidelines</h3>
              <p className="text-sm text-blue-700">
                Define requirements, expectations, and assessment criteria for this session. 
                Students will see these guidelines when they access this session.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          {/* Requirements Text Area */}
          <div className="mb-6">
            <label className="block text-gray-900 mb-2">
              Session Requirements & Expectations
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Describe what students need to accomplish, deliverables, assessment criteria, and any important notes.
            </p>
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Enter session requirements...&#10;&#10;Example:&#10;• Complete literature review on relevant topics&#10;• Identify and document at least 3 similar systems&#10;• Define project scope and objectives&#10;• Create initial project timeline&#10;&#10;Deliverables:&#10;• Research summary document (PDF)&#10;• Project proposal outline&#10;• Timeline chart&#10;&#10;Assessment Criteria:&#10;• Depth of research (40%)&#10;• Clarity of project scope (30%)&#10;• Feasibility of timeline (30%)"
              className="w-full h-80 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
            />
          </div>

          {/* File Upload Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <label className="block text-gray-900 mb-1">
                  Supporting Materials
                </label>
                <p className="text-sm text-gray-600">
                  Upload reference documents, templates, or resources (max {MAX_FILES} files)
                </p>
              </div>
              <span className="text-sm text-gray-500">
                {uploadedFiles.length} / {MAX_FILES} files
              </span>
            </div>

            {/* Upload Button */}
            {uploadedFiles.length < MAX_FILES && (
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors mb-4">
                <Upload className="w-4 h-4" />
                <span>Choose Files</span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.docx,.xlsx,.doc,.xls,.pptx,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            )}

            {/* Maximum files warning */}
            {uploadedFiles.length >= MAX_FILES && (
              <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-4">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <p className="text-sm text-amber-700">
                  Maximum number of files reached. Remove a file to upload a new one.
                </p>
              </div>
            )}

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm">{file.name}</p>
                        <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Save Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-200 mt-6">
            <button
              onClick={handleSave}
              disabled={saveStatus === 'saving' || !requirements.trim()}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                saveStatus === 'success'
                  ? 'bg-green-600 text-white'
                  : saveStatus === 'saving'
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : !requirements.trim()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {saveStatus === 'saving' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : saveStatus === 'success' ? (
                <>
                  <Save className="w-5 h-5" />
                  <span>Saved Successfully!</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Save Guidelines</span>
                </>
              )}
            </button>
            <button
              onClick={onBack}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
