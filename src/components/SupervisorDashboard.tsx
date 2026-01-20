import { GraduationCap, User, LogOut, Users, ArrowRight, Calendar, ChevronDown, Plus, Upload, Edit2, Settings } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { getCurrentBlock, getAvailableYears, getSemestersForYear, getBlocksBySemester, formatBlockDateRange, getBlockStatus, type AcademicBlock } from '../constants/academicCalendar';

interface SupervisorDashboardProps {
  onLogout: () => void;
  onProjectClick: (projectId: number) => void;
  onViewAllStudents: () => void;
  onCreateProject?: () => void;
  onBulkUpload?: () => void;
  onModifyProjects?: () => void;
  onEditProject?: (projectId: number) => void;
  onConfigureDefaultSessions?: () => void;
}

export function SupervisorDashboard({ onLogout, onProjectClick, onViewAllStudents, onCreateProject, onBulkUpload, onModifyProjects, onEditProject, onConfigureDefaultSessions }: SupervisorDashboardProps) {
  // Block filtering state
  const [selectedBlock, setSelectedBlock] = useState<AcademicBlock | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedSemester, setSelectedSemester] = useState<string>('');
  const [showBlockDropdown, setShowBlockDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Initialize with current block
  useEffect(() => {
    const currentBlock = getCurrentBlock();
    if (currentBlock) {
      setSelectedBlock(currentBlock);
      setSelectedYear(currentBlock.year);
      setSelectedSemester(currentBlock.semester);
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowBlockDropdown(false);
      }
    };

    if (showBlockDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showBlockDropdown]);

  const projects = [
    { 
      id: 1, 
      title: 'AI-Based Energy Optimisation', 
      students: ['Ali Rezaei', 'Sara Nguyen', 'John Lee'],
      studentCount: 3
    },
    { 
      id: 2, 
      title: 'Smart Traffic Management System', 
      students: ['Emma Johnson', 'Liam Chen'],
      studentCount: 2
    },
    { 
      id: 3, 
      title: 'Healthcare Appointment Scheduler', 
      students: ['Sophia Williams', 'Noah Martinez', 'Olivia Brown'],
      studentCount: 3
    },
    { 
      id: 4, 
      title: 'E-Learning Platform Analytics', 
      students: ['James Wilson', 'Isabella Garcia'],
      studentCount: 2
    },
    { 
      id: 5, 
      title: 'Financial Portfolio Tracker', 
      students: ['Ethan Davis', 'Mia Rodriguez', 'Lucas Anderson'],
      studentCount: 3
    },
    { 
      id: 6, 
      title: 'IoT Home Automation System', 
      students: ['Charlotte Taylor', 'Alexander Martinez'],
      studentCount: 2
    },
    { 
      id: 7, 
      title: 'Blockchain Supply Chain Tracker', 
      students: ['Amelia Thompson', 'Benjamin White', 'Harper Harris'],
      studentCount: 3
    },
    { 
      id: 8, 
      title: 'Machine Learning Image Recognition', 
      students: ['Evelyn Clark', 'William Lewis'],
      studentCount: 2
    },
    { 
      id: 9, 
      title: 'Social Media Sentiment Analysis', 
      students: ['Abigail Walker', 'Michael Hall', 'Emily Young'],
      studentCount: 3
    },
    { 
      id: 10, 
      title: 'Cybersecurity Threat Detection', 
      students: ['Daniel King', 'Sofia Wright'],
      studentCount: 2
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'On Track':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Needs Attention':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 85) return 'bg-green-600';
    if (progress >= 70) return 'bg-blue-600';
    if (progress >= 60) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900">Final Year Project Management</h1>
                <p className="text-sm text-gray-600">Victoria University</p>
              </div>
            </div>

            {/* Right Side - User Info */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900">Dr Jane Smith</p>
                  <p className="text-sm text-purple-700">Supervisor</p>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 mb-2">Supervisor Dashboard</h2>
            <p className="text-gray-600">Manage and monitor all your supervised projects</p>
          </div>
          <div className="flex items-center gap-3">
            {onCreateProject && (
              <button 
                onClick={onCreateProject}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Create Project</span>
              </button>
            )}
            {onBulkUpload && (
              <button 
                onClick={onBulkUpload}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 active:bg-green-800 transition-colors"
              >
                <Upload className="w-5 h-5" />
                <span>Upload Projects</span>
              </button>
            )}
            {onModifyProjects && (
              <button 
                onClick={onModifyProjects}
                className="flex items-center gap-2 px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 active:bg-yellow-800 transition-colors"
              >
                <Edit2 className="w-5 h-5" />
                <span>Modify Projects</span>
              </button>
            )}
            <button 
              onClick={onViewAllStudents}
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 active:bg-purple-800 transition-colors"
            >
              <Users className="w-5 h-5" />
              <span>View All Students</span>
            </button>
            {onConfigureDefaultSessions && (
              <button 
                onClick={onConfigureDefaultSessions}
                className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 active:bg-gray-800 transition-colors"
              >
                <Settings className="w-5 h-5" />
                <span>Configure Sessions</span>
              </button>
            )}
          </div>
        </div>

        {/* Block Filter Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700">Academic Block:</span>
              </div>
              
              {/* Block Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowBlockDropdown(!showBlockDropdown)}
                  className="flex items-center gap-3 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <div>
                    <p className="text-sm text-blue-900">{selectedBlock?.displayName || 'Select Block'}</p>
                    {selectedBlock && (
                      <p className="text-xs text-blue-600">{formatBlockDateRange(selectedBlock)}</p>
                    )}
                  </div>
                  <ChevronDown className="w-4 h-4 text-blue-600" />
                </button>

                {/* Dropdown Menu */}
                {showBlockDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-96 overflow-y-auto" ref={dropdownRef}>
                    {/* Year Selection */}
                    <div className="p-4 border-b border-gray-200">
                      <label className="text-sm text-gray-600 mb-2 block">Year</label>
                      <div className="flex gap-2">
                        {getAvailableYears().map((year) => (
                          <button
                            key={year}
                            onClick={() => {
                              setSelectedYear(year);
                              const semesters = getSemestersForYear(year);
                              if (semesters.length > 0) {
                                setSelectedSemester(semesters[0]);
                              }
                            }}
                            className={`px-4 py-2 rounded-lg transition-colors ${
                              selectedYear === year
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {year}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Semester and Block Selection */}
                    {getSemestersForYear(selectedYear).map((semester) => {
                      const blocks = getBlocksBySemester(selectedYear, semester as any);
                      return (
                        <div key={semester} className="border-b border-gray-200 last:border-b-0">
                          <div className="px-4 py-3 bg-gray-50">
                            <p className="text-sm text-gray-700">{semester}</p>
                          </div>
                          <div className="p-2">
                            {blocks.map((block) => {
                              const status = getBlockStatus(block);
                              const statusColors = {
                                current: 'bg-green-50 border-green-200 text-green-700',
                                past: 'bg-gray-50 border-gray-200 text-gray-600',
                                upcoming: 'bg-blue-50 border-blue-200 text-blue-700'
                              };
                              
                              return (
                                <button
                                  key={block.id}
                                  onClick={() => {
                                    setSelectedBlock(block);
                                    setSelectedYear(block.year);
                                    setSelectedSemester(block.semester);
                                    setShowBlockDropdown(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-lg mb-2 border transition-colors hover:shadow-sm ${
                                    selectedBlock?.id === block.id
                                      ? 'bg-blue-100 border-blue-300'
                                      : statusColors[status]
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="text-sm">{block.name}</p>
                                      <p className="text-xs mt-1">{formatBlockDateRange(block)}</p>
                                    </div>
                                    {status === 'current' && (
                                      <span className="text-xs px-2 py-1 bg-green-200 text-green-800 rounded">
                                        Current
                                      </span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Block Status Badge */}
            {selectedBlock && (
              <div className="flex items-center gap-2">
                {getBlockStatus(selectedBlock) === 'current' && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-lg text-sm">
                    Current Block
                  </span>
                )}
                {getBlockStatus(selectedBlock) === 'past' && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 border border-gray-200 rounded-lg text-sm">
                    Historical
                  </span>
                )}
                {getBlockStatus(selectedBlock) === 'upcoming' && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 border border-blue-200 rounded-lg text-sm">
                    Upcoming
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* My Projects Section */}
        <div className="mb-6">
          <h3 className="text-gray-900 mb-6">My Projects</h3>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                {/* Project Title */}
                <h4 className="text-gray-900 mb-4">{project.title}</h4>
                
                {/* Student Info */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{project.studentCount} {project.studentCount === 1 ? 'student' : 'students'}</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    {project.students.join(', ')}
                  </p>
                </div>

                {/* View Project Button */}
                <button 
                  onClick={() => onProjectClick(project.id)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}