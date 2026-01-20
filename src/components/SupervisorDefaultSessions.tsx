import { GraduationCap, ArrowLeft, Plus, Trash2, Save, Calendar, ChevronDown, List, FileText, Upload, X, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getAvailableYears, getSemestersForYear, getBlocksBySemester, type AcademicBlock } from '../constants/academicCalendar';

interface SupervisorDefaultSessionsProps {
  onBack: () => void;
}

interface SessionGuideline {
  requirements: string;
  files: { name: string; size: number; url?: string }[];
}

interface Session {
  id: string;
  number: number;
  title: string;
  guideline?: SessionGuideline;
}

export function SupervisorDefaultSessions({ onBack }: SupervisorDefaultSessionsProps) {
  // Academic period selection
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedSemester, setSelectedSemester] = useState<string>('');
  const [selectedBlock, setSelectedBlock] = useState<AcademicBlock | null>(null);
  
  // Sessions state
  const [sessions, setSessions] = useState<Session[]>([]);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [hasLoadedSessions, setHasLoadedSessions] = useState(false);
  
  // Guidelines modal state
  const [editingSession, setEditingSession] = useState<Session | null>(null);
  const [guidelineText, setGuidelineText] = useState('');
  const [guidelineFiles, setGuidelineFiles] = useState<{ name: string; size: number }[]>([]);

  // Get available options
  const availableYears = getAvailableYears();
  const availableSemesters = selectedYear ? getSemestersForYear(selectedYear) : [];
  const availableBlocks = selectedYear && selectedSemester ? getBlocksBySemester(selectedYear, selectedSemester as any) : [];

  // Initialize default 11 sessions
  const initializeDefaultSessions = () => {
    const defaultSessions: Session[] = [
      { id: '1', number: 1, title: 'Project Initiation and Team Formation' },
      { id: '2', number: 2, title: 'Requirements Analysis and Planning' },
      { id: '3', number: 3, title: 'System Design and Architecture' },
      { id: '4', number: 4, title: 'Development Sprint 1' },
      { id: '5', number: 5, title: 'Development Sprint 2' },
      { id: '6', number: 6, title: 'Mid-Project Review and Testing' },
      { id: '7', number: 7, title: 'Development Sprint 3' },
      { id: '8', number: 8, title: 'Integration and System Testing' },
      { id: '9', number: 9, title: 'Final Testing and Documentation' },
      { id: '10', number: 10, title: 'Project Presentation Preparation' },
      { id: '11', number: 11, title: 'Final Presentation and Submission' },
    ];
    setSessions(defaultSessions);
    setHasLoadedSessions(true);
  };

  // Load sessions when block is selected
  useEffect(() => {
    if (selectedBlock) {
      // In a real app, this would fetch from backend:
      // GET /api/supervisor/default-sessions?year={year}&semester={semester}&block={block}
      // For now, we'll initialize with default sessions
      initializeDefaultSessions();
    } else {
      setSessions([]);
      setHasLoadedSessions(false);
    }
  }, [selectedBlock]);

  // Auto-select first semester when year changes and semesters become available
  useEffect(() => {
    if (selectedYear && availableSemesters.length > 0 && !selectedSemester) {
      setSelectedSemester(availableSemesters[0]);
    }
  }, [selectedYear, availableSemesters, selectedSemester]);

  // Auto-select first block when semester changes and blocks become available
  useEffect(() => {
    if (selectedSemester && availableBlocks.length > 0 && !selectedBlock) {
      const firstBlock = availableBlocks[0];
      setSelectedBlock(firstBlock);
    }
  }, [selectedSemester, availableBlocks]);

  // Handle year change
  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    setSelectedSemester('');
    setSelectedBlock(null);
    setSessions([]);
    setHasLoadedSessions(false);
  };

  // Handle semester change
  const handleSemesterChange = (semesterId: string) => {
    setSelectedSemester(semesterId);
    setSelectedBlock(null);
    setSessions([]);
    setHasLoadedSessions(false);
  };

  // Handle block change
  const handleBlockChange = (blockId: string) => {
    const block = availableBlocks.find(b => b.id === blockId);
    setSelectedBlock(block || null);
  };

  // Add new session
  const handleAddSession = () => {
    const newNumber = sessions.length + 1;
    const newSession: Session = {
      id: Date.now().toString(),
      number: newNumber,
      title: `Session ${newNumber}`
    };
    setSessions([...sessions, newSession]);
  };

  // Delete session
  const handleDeleteSession = (id: string) => {
    const updatedSessions = sessions
      .filter(s => s.id !== id)
      .map((s, index) => ({ ...s, number: index + 1 }));
    setSessions(updatedSessions);
  };

  // Update session title
  const handleUpdateTitle = (id: string, newTitle: string) => {
    setSessions(sessions.map(s => 
      s.id === id ? { ...s, title: newTitle } : s
    ));
  };
  
  // Open guidelines modal
  const handleOpenGuidelines = (session: Session) => {
    setEditingSession(session);
    setGuidelineText(session.guideline?.requirements || '');
    setGuidelineFiles(session.guideline?.files || []);
  };
  
  // Close guidelines modal
  const handleCloseGuidelines = () => {
    setEditingSession(null);
    setGuidelineText('');
    setGuidelineFiles([]);
  };
  
  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const remainingSlots = 5 - guidelineFiles.length;
      
      if (newFiles.length > remainingSlots) {
        alert(`You can only upload 5 files total. You have ${remainingSlots} slots remaining.`);
        return;
      }
      
      const filesWithMetadata = newFiles.map(file => ({
        name: file.name,
        size: file.size
      }));
      
      setGuidelineFiles(prev => [...prev, ...filesWithMetadata]);
    }
  };
  
  // Remove file
  const handleRemoveFile = (index: number) => {
    setGuidelineFiles(prev => prev.filter((_, i) => i !== index));
  };
  
  // Save guidelines
  const handleSaveGuidelines = () => {
    if (!editingSession) return;
    
    setSessions(sessions.map(s => 
      s.id === editingSession.id 
        ? { 
            ...s, 
            guideline: {
              requirements: guidelineText,
              files: guidelineFiles
            }
          } 
        : s
    ));
    
    handleCloseGuidelines();
  };
  
  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  // Save sessions
  const handleSave = () => {
    if (!selectedBlock) return;
    
    setSaveStatus('saving');

    // In a real app, this would save to backend:
    // POST /api/supervisor/default-sessions
    // Body: { year, semester, block, sessions }
    
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => {
        setSaveStatus('idle');
      }, 2000);
    }, 1000);
  };

  const isSelectionComplete = selectedYear && selectedSemester && selectedBlock;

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
              <h1 className="text-gray-900">Default Sessions Configuration</h1>
              <p className="text-sm text-gray-600">Victoria University - Supervisor</p>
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
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-blue-900 mb-1">About Default Sessions</h3>
              <p className="text-sm text-blue-700">
                Configure default session titles for a specific block. When you create or view projects in this block, 
                these session titles will be used automatically. Default sessions can be different for each block.
              </p>
            </div>
          </div>
        </div>

        {/* Selection Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Select Block</h2>
              <p className="text-sm text-gray-600">Choose the year, semester, and block to configure</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Year Selection */}
            <div>
              <label htmlFor="year" className="text-sm text-gray-700 mb-2 block">Year</label>
              <div className="relative">
                <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  id="year"
                  value={selectedYear}
                  onChange={(e) => handleYearChange(Number(e.target.value))}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  {availableYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Semester Selection */}
            <div>
              <label htmlFor="semester" className="text-sm text-gray-700 mb-2 block">Semester</label>
              <div className="relative">
                <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  id="semester"
                  value={selectedSemester}
                  onChange={(e) => handleSemesterChange(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select Semester</option>
                  {availableSemesters.map(sem => (
                    <option key={sem} value={sem}>{sem}</option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Block Selection */}
            <div>
              <label htmlFor="block" className="text-sm text-gray-700 mb-2 block">Block</label>
              <div className="relative">
                <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  id="block"
                  value={selectedBlock?.id || ''}
                  onChange={(e) => handleBlockChange(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select Block</option>
                  {availableBlocks.map(block => (
                    <option key={block.id} value={block.id}>{block.name}</option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {selectedBlock && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700">
                <strong>Selected:</strong> {selectedYear} - {selectedSemester} - {selectedBlock.name}
              </p>
            </div>
          )}
        </div>

        {/* Sessions Configuration */}
        {isSelectionComplete && hasLoadedSessions && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <List className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-gray-900">Session Configuration</h2>
                  <p className="text-sm text-gray-600">
                    {sessions.length} {sessions.length === 1 ? 'session' : 'sessions'} configured
                  </p>
                </div>
              </div>
              <button
                onClick={handleAddSession}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Session</span>
              </button>
            </div>

            {/* Sessions List */}
            <div className="space-y-3 mb-6">
              {sessions.map((session) => (
                <div 
                  key={session.id} 
                  className="flex flex-col gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {/* Session Number */}
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-700 font-semibold">{session.number}</span>
                      </div>
                    </div>

                    {/* Session Title Input */}
                    <div className="flex-1">
                      <input
                        type="text"
                        value={session.title}
                        onChange={(e) => handleUpdateTitle(session.id, e.target.value)}
                        placeholder="Enter session title"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDeleteSession(session.id)}
                      className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete session"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Configure Guidelines Button */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenGuidelines(session)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        session.guideline?.requirements 
                          ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100' 
                          : 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">
                        {session.guideline?.requirements ? 'Edit Guidelines' : 'Configure Guidelines'}
                      </span>
                    </button>
                    {session.guideline?.requirements && (
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <FileText className="w-3 h-3" />
                        <span>{session.guideline.files.length} file{session.guideline.files.length !== 1 ? 's' : ''} attached</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {sessions.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
                <List className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">No sessions configured</p>
                <p className="text-sm text-gray-500 mb-4">Add your first session to get started</p>
                <button
                  onClick={handleAddSession}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add First Session</span>
                </button>
              </div>
            )}

            {/* Save Button */}
            {sessions.length > 0 && (
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleSave}
                  disabled={saveStatus === 'saving'}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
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
                      <span>Save Default Sessions</span>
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
            )}
          </div>
        )}

        {/* Placeholder when no block selected */}
        {!isSelectionComplete && (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">Select Block</h3>
            <p className="text-gray-600 mb-4">
              Please select a year, semester, and block to configure default sessions
            </p>
          </div>
        )}
      </main>
      
      {/* Guidelines Modal */}
      {editingSession && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-gray-900">Session {editingSession.number} Guidelines</h3>
                <p className="text-sm text-gray-600">{editingSession.title}</p>
              </div>
              <button
                onClick={handleCloseGuidelines}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="text-blue-900 mb-1">Session Guidelines</h4>
                    <p className="text-sm text-blue-700">
                      Define requirements, expectations, and assessment criteria. Students will see these when they access this session.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Requirements Text Area */}
              <div className="mb-6">
                <label className="block text-gray-900 mb-2">
                  Session Requirements & Expectations
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  Describe what students need to accomplish, deliverables, and assessment criteria.
                </p>
                <textarea
                  value={guidelineText}
                  onChange={(e) => setGuidelineText(e.target.value)}
                  placeholder="Enter session requirements...&#10;&#10;Example:&#10;• Complete literature review&#10;• Identify 3+ similar systems&#10;• Define project scope & objectives&#10;• Create project timeline&#10;&#10;Deliverables:&#10;• Research summary (PDF)&#10;• Project proposal outline&#10;• Timeline chart&#10;&#10;Assessment Criteria:&#10;• Depth of research (40%)&#10;• Clarity of scope (30%)&#10;• Feasibility of timeline (30%)"
                  className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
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
                      Upload reference documents, templates, or resources (max 5 files)
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {guidelineFiles.length} / 5 files
                  </span>
                </div>
                
                {/* Upload Button */}
                {guidelineFiles.length < 5 && (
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
                
                {/* Uploaded Files List */}
                {guidelineFiles.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {guidelineFiles.map((file, index) => (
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
              
              {/* Modal Actions */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSaveGuidelines}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-5 h-5" />
                  <span>Save Guidelines</span>
                </button>
                <button
                  onClick={handleCloseGuidelines}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}