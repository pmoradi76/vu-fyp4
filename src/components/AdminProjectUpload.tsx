import { GraduationCap, ArrowLeft, Upload, FileSpreadsheet, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { useState } from 'react';

interface AdminProjectUploadProps {
  onBack: () => void;
}

export function AdminProjectUpload({ onBack }: AdminProjectUploadProps) {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [fileName, setFileName] = useState<string>('');
  const [uploadResults, setUploadResults] = useState<{
    projectsCreated: number;
    studentsAssigned: number;
    errors: string[];
  } | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setUploadStatus('uploading');

    // Simulate file processing
    setTimeout(() => {
      setUploadStatus('success');
      setUploadResults({
        projectsCreated: 42,
        studentsAssigned: 126,
        errors: []
      });
    }, 2000);
  };

  const downloadTemplate = () => {
    // In production, this would download an actual Excel template
    alert('Excel template would be downloaded here');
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
              <h1 className="text-gray-900">Upload Projects & Teams</h1>
              <p className="text-sm text-gray-600">Victoria University - Admin</p>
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
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="text-gray-900 mb-3">How to Upload Projects</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>Download the Excel template below</li>
            <li>Fill in project details, supervisor assignments, and student teams</li>
            <li>Save the file and upload it using the form below</li>
            <li>Review the results and check for any errors</li>
          </ol>
        </div>

        {/* Download Template */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">Excel Template</h3>
              <p className="text-sm text-gray-600 mb-4">
                Download the template with the correct format for project assignments
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded p-3 mb-4">
                <p className="text-xs text-gray-700 mb-2">Required columns:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Project ID</li>
                  <li>• Project Title</li>
                  <li>• Supervisor Staff ID</li>
                  <li>• Supervisor Name</li>
                  <li>• Student IDs (comma-separated)</li>
                  <li>• Student Names (comma-separated)</li>
                </ul>
              </div>
            </div>
            <button
              onClick={downloadTemplate}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Template</span>
            </button>
          </div>
        </div>

        {/* Upload Form */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Upload Excel File</h3>
          
          <label className="block">
            <div className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              uploadStatus === 'uploading' ? 'border-blue-400 bg-blue-50' :
              uploadStatus === 'success' ? 'border-green-400 bg-green-50' :
              uploadStatus === 'error' ? 'border-red-400 bg-red-50' :
              'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
                disabled={uploadStatus === 'uploading'}
              />
              
              {uploadStatus === 'idle' && (
                <>
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-600">Excel files only (.xlsx, .xls)</p>
                </>
              )}
              
              {uploadStatus === 'uploading' && (
                <>
                  <FileSpreadsheet className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-pulse" />
                  <p className="text-gray-900 mb-2">Processing {fileName}...</p>
                  <p className="text-sm text-gray-600">Please wait</p>
                </>
              )}
              
              {uploadStatus === 'success' && (
                <>
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Upload Successful!</p>
                  <p className="text-sm text-gray-600">{fileName}</p>
                </>
              )}
              
              {uploadStatus === 'error' && (
                <>
                  <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Upload Failed</p>
                  <p className="text-sm text-gray-600">Please check the file format and try again</p>
                </>
              )}
            </div>
          </label>
        </div>

        {/* Upload Results */}
        {uploadResults && uploadStatus === 'success' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-gray-900 mb-4">Upload Results</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Projects Created</p>
                <p className="text-3xl text-green-700">{uploadResults.projectsCreated}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Students Assigned</p>
                <p className="text-3xl text-blue-700">{uploadResults.studentsAssigned}</p>
              </div>
            </div>

            {uploadResults.errors.length === 0 ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-green-700">All projects and teams imported successfully!</p>
                </div>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-700 mb-2">Errors Found:</p>
                    <ul className="text-sm text-red-600 space-y-1">
                      {uploadResults.errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setUploadStatus('idle');
                  setFileName('');
                  setUploadResults(null);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Upload Another File
              </button>
              <button
                onClick={onBack}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
