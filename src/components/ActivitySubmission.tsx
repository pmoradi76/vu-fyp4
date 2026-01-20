import { GraduationCap, ArrowLeft, Info, Upload, FileText, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface ActivitySubmissionProps {
  sessionId: number;
  activityTitle: string;
  revisionRound: number;
  onBack: () => void;
  onSubmit: (sessionId: number, activityTitle: string, submission: string, files: File[]) => void;
}

export function ActivitySubmission({ sessionId, activityTitle, revisionRound, onBack, onSubmit }: ActivitySubmissionProps) {
  const [workDescription, setWorkDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showDraftSaved, setShowDraftSaved] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isRevision = revisionRound > 0;

  // Determine activity content based on title
  const getActivityContent = () => {
    if (activityTitle === 'Session Planning') {
      return {
        subtitle: 'Planning',
        label: 'Describe your plan for this session and your intended contribution to the project.',
        helper: 'Be specific about tasks, responsibilities, and expected outcomes.',
        placeholder: 'Enter your session plan here...'
      };
    } else if (activityTitle === 'Session Progress Update') {
      return {
        subtitle: 'Progress Update',
        label: 'Describe the progress you have made so far and any challenges encountered.',
        helper: 'Include what you have completed, current blockers, and adjustments to your plan.',
        placeholder: 'Enter your progress update here...'
      };
    } else if (activityTitle === 'Session Report') {
      return {
        subtitle: 'Reflection and Outcomes',
        label: 'Reflect on what you achieved this session and document the outcomes.',
        helper: 'Summarize key achievements, lessons learned, and next steps.',
        placeholder: 'Enter your session report here...'
      };
    }
    // Default fallback
    return {
      subtitle: 'Activity Submission',
      label: 'Enter your submission for this activity.',
      helper: 'Provide detailed information about your work.',
      placeholder: 'Enter your submission here...'
    };
  };

  const content = getActivityContent();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...', { workDescription, uploadedFiles });
    setShowDraftSaved(true);
    setTimeout(() => setShowDraftSaved(false), 3000);
  };

  const handleSubmit = () => {
    console.log('Submitting for review...', { workDescription, uploadedFiles });
    setIsSubmitted(true);
    // Simulate AI processing delay
    setTimeout(() => {
      onSubmit(sessionId, activityTitle, workDescription, uploadedFiles);
    }, 1500);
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
            <span>Back to Session</span>
          </button>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-gray-900">{activityTitle}</h2>
            {isRevision && (
              <div className="px-3 py-1 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="text-sm text-blue-900">Revision Round {revisionRound + 1}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">Session {sessionId}</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        {isRevision && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-900">
              Please revise your submission based on the feedback provided. Address all required actions before resubmitting.
            </p>
          </div>
        )}

        {isSubmitted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-green-900 mb-2">Submission Successful</h3>
              <p className="text-green-800 mb-4">
                Your work has been submitted for review. Your supervisor will provide feedback once they have reviewed your submission.
              </p>
              <button
                onClick={onBack}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Return to Session
              </button>
            </div>
          </div>
        )}

        {showDraftSaved && !isSubmitted && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <p className="text-blue-900">
              Draft saved successfully. You can continue editing and submit when ready.
            </p>
          </div>
        )}

        {!isSubmitted && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-blue-900">
              This is an individual submission. Each student must submit their own work, even for group projects.
            </p>
          </div>
        )}

        {!isSubmitted && (
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            {/* Student Input Section */}
            <section className="mb-8">
              <h3 className="text-gray-900 mb-6">Your Work for This Session</h3>
              
              <div>
                <label 
                  htmlFor="work-description" 
                  className="block text-gray-700 mb-2"
                >
                  {content.label}
                </label>
                <textarea
                  id="work-description"
                  value={workDescription}
                  onChange={(e) => setWorkDescription(e.target.value)}
                  rows={10}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-vertical"
                  placeholder={content.placeholder}
                />
                <p className="text-sm text-gray-600 mt-2">
                  {content.helper}
                </p>
              </div>
            </section>

            {/* File Upload Section */}
            <section className="mb-8 pb-8 border-b border-gray-200">
              <h4 className="text-gray-900 mb-4">Upload Supporting Documents (Optional)</h4>
              
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  isDragging 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-300 bg-gray-50'
                }`}
              >
                <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-700 mb-2">
                  Drag and drop files here, or
                </p>
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="inline-block px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                    Browse Files
                  </span>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileInput}
                    className="hidden"
                    accept=".pdf,.docx,.pptx,.zip,.png"
                  />
                </label>
                <p className="text-sm text-gray-600 mt-3">
                  Accepted formats: PDF, DOCX, PPTX, ZIP, PNG
                </p>
              </div>

              {/* Uploaded Files List */}
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <div>
                          <p className="text-gray-900">{file.name}</p>
                          <p className="text-sm text-gray-600">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-red-600 hover:text-red-700 text-sm px-3 py-1 hover:bg-red-50 rounded transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={handleSaveDraft}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Save Draft
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
              >
                Submit for Review
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}