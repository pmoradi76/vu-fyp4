import { GraduationCap, ArrowLeft, Save, FileText, Users, Calendar, BookOpen, X, UserPlus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getAvailableYears, getSemestersForYear, getBlocksBySemester, type AcademicBlock } from '../constants/academicCalendar';

interface SupervisorProjectCreationProps {
  onBack: () => void;
  existingProject?: {
    id: number;
    title: string;
    description: string;
    year: number;
    semester: string;
    blockId: string;
    students: { id: string; name: string; email: string }[];
  };
  isEditMode?: boolean;
}

interface Student {
  id: string;
  name: string;
  email: string;
}

export function SupervisorProjectCreation({ onBack, existingProject, isEditMode = false }: SupervisorProjectCreationProps) {
  const [selectedYear, setSelectedYear] = useState<number>(existingProject?.year || new Date().getFullYear());
  const [selectedSemester, setSelectedSemester] = useState<string>(existingProject?.semester || '');
  const [selectedBlock, setSelectedBlock] = useState<AcademicBlock | null>(null);
  const [projectTitle, setProjectTitle] = useState(existingProject?.title || '');
  const [projectDescription, setProjectDescription] = useState(existingProject?.description || '');
  const [selectedStudents, setSelectedStudents] = useState<Student[]>(existingProject?.students || []);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [showStudentSearch, setShowStudentSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Available students (mock data - would come from API)
  const availableStudents: Student[] = [
    { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@student.vu.edu.au' },
    { id: 's4400124', name: 'Sara Nguyen', email: 'sara.nguyen@student.vu.edu.au' },
    { id: 's4400125', name: 'John Lee', email: 'john.lee@student.vu.edu.au' },
    { id: 's4400126', name: 'Emma Wilson', email: 'emma.wilson@student.vu.edu.au' },
    { id: 's4400127', name: 'James Anderson', email: 'james.anderson@student.vu.edu.au' },
    { id: 's4400128', name: 'Sophia Martinez', email: 'sophia.martinez@student.vu.edu.au' },
    { id: 's4400129', name: 'David Chen', email: 'david.chen@student.vu.edu.au' },
    { id: 's4400130', name: 'Olivia Brown', email: 'olivia.brown@student.vu.edu.au' },
  ];

  // Filter out already selected students
  const filteredStudents = availableStudents
    .filter(student => !selectedStudents.find(s => s.id === student.id))
    .filter(student => 
      searchQuery === '' || 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // Initialize semester and block when year changes
  useEffect(() => {
    const semesters = getSemestersForYear(selectedYear);
    if (semesters.length > 0 && !selectedSemester) {
      setSelectedSemester(semesters[0]);
    }
  }, [selectedYear, selectedSemester]);

  // Get blocks for selected semester
  const blocks = selectedSemester ? getBlocksBySemester(selectedYear, selectedSemester as any) : [];

  // Set initial block if editing
  useEffect(() => {
    if (existingProject && blocks.length > 0) {
      const block = blocks.find(b => b.id === existingProject.blockId);
      if (block) {
        setSelectedBlock(block);
      }
    }
  }, [existingProject, blocks]);

  const handleAddStudent = (student: Student) => {
    setSelectedStudents([...selectedStudents, student]);
    setSearchQuery('');
  };

  const handleRemoveStudent = (studentId: string) => {
    setSelectedStudents(selectedStudents.filter(s => s.id !== studentId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => {
        onBack();
      }, 1500);
    }, 1000);
  };

  const isFormValid = projectTitle && projectDescription && selectedBlock && selectedStudents.length > 0;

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
              <h1 className="text-gray-900">{isEditMode ? 'Edit Project' : 'Create New Project'}</h1>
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
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-gray-900">{isEditMode ? 'Update Project Details' : 'Project Information'}</h2>
              <p className="text-sm text-gray-600">
                {isEditMode ? 'Modify project details and team members' : 'Fill in the details for your new project'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Academic Period Selection */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-gray-900">Academic Period</h3>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Year */}
                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Year</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(Number(e.target.value));
                      setSelectedSemester('');
                      setSelectedBlock(null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {getAvailableYears().map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Semester */}
                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Semester</label>
                  <select
                    value={selectedSemester}
                    onChange={(e) => {
                      setSelectedSemester(e.target.value);
                      setSelectedBlock(null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Semester</option>
                    {getSemestersForYear(selectedYear).map((semester) => (
                      <option key={semester} value={semester}>{semester}</option>
                    ))}
                  </select>
                </div>

                {/* Block */}
                <div>
                  <label className="text-sm text-gray-700 mb-2 block">Block</label>
                  <select
                    value={selectedBlock?.id || ''}
                    onChange={(e) => {
                      const block = blocks.find(b => b.id === e.target.value);
                      setSelectedBlock(block || null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={!selectedSemester}
                  >
                    <option value="">Select Block</option>
                    {blocks.map((block) => (
                      <option key={block.id} value={block.id}>{block.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Project Title */}
            <div>
              <label htmlFor="title" className="text-sm text-gray-700 mb-2 block">
                Project Title *
              </label>
              <div className="relative">
                <BookOpen className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="title"
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g., AI-Based Energy Optimisation System"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Project Description */}
            <div>
              <label htmlFor="description" className="text-sm text-gray-700 mb-2 block">
                Project Description *
              </label>
              <textarea
                id="description"
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Provide a detailed description of the project objectives, scope, and expected outcomes..."
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                required
              />
              <p className="text-xs text-gray-600 mt-1">
                {projectDescription.length} characters
              </p>
            </div>

            {/* Team Members */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-gray-700">
                  Team Members * ({selectedStudents.length} student{selectedStudents.length !== 1 ? 's' : ''})
                </label>
                <button
                  type="button"
                  onClick={() => setShowStudentSearch(!showStudentSearch)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add Student</span>
                </button>
              </div>

              {/* Student Search */}
              {showStudentSearch && (
                <div className="mb-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, ID, or email..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((student) => (
                        <button
                          key={student.id}
                          type="button"
                          onClick={() => handleAddStudent(student)}
                          className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all text-left"
                        >
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{student.name}</p>
                            <p className="text-xs text-gray-600">{student.id} • {student.email}</p>
                          </div>
                          <UserPlus className="w-5 h-5 text-blue-600" />
                        </button>
                      ))
                    ) : (
                      <p className="text-sm text-gray-600 text-center py-4">
                        {searchQuery ? 'No students found matching your search' : 'All students have been added'}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Selected Students */}
              <div className="space-y-2">
                {selectedStudents.length > 0 ? (
                  selectedStudents.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-600">{student.id} • {student.email}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveStudent(student.id)}
                        className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg text-center">
                    <Users className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No students added yet</p>
                    <p className="text-xs text-gray-500 mt-1">Click "Add Student" to build your team</p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={!isFormValid || saveStatus === 'saving'}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                  saveStatus === 'success'
                    ? 'bg-green-600 text-white'
                    : saveStatus === 'saving' || !isFormValid
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {saveStatus === 'saving' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{isEditMode ? 'Updating...' : 'Creating...'}</span>
                  </>
                ) : saveStatus === 'success' ? (
                  <>
                    <Save className="w-5 h-5" />
                    <span>{isEditMode ? 'Project Updated!' : 'Project Created!'}</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>{isEditMode ? 'Update Project' : 'Create Project'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
