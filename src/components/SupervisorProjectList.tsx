import { GraduationCap, ArrowLeft, Edit, Users, Calendar, Search, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCurrentBlock, getAvailableYears, getSemestersForYear, getBlocksBySemester, formatBlockDateRange, getBlockStatus, type AcademicBlock } from '../constants/academicCalendar';

interface SupervisorProjectListProps {
  onBack: () => void;
  onEditProject: (project: ProjectData) => void;
}

interface ProjectData {
  id: number;
  title: string;
  description: string;
  year: number;
  semester: string;
  blockId: string;
  blockName: string;
  students: { id: string; name: string; email: string }[];
}

export function SupervisorProjectList({ onBack, onEditProject }: SupervisorProjectListProps) {
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedSemester, setSelectedSemester] = useState<string>('');
  const [selectedBlock, setSelectedBlock] = useState<AcademicBlock | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize with current block
  useEffect(() => {
    const currentBlock = getCurrentBlock();
    if (currentBlock) {
      setSelectedYear(currentBlock.year);
      setSelectedSemester(currentBlock.semester);
      setSelectedBlock(currentBlock);
    }
  }, []);

  // Mock projects data - in real app, this would come from API
  const allProjects: ProjectData[] = [
    {
      id: 1,
      title: 'AI-Based Energy Optimisation System',
      description: 'Develop an intelligent system to optimize energy consumption in smart buildings using machine learning algorithms.',
      year: 2026,
      semester: 'Semester 1',
      blockId: '2026-s1-b1',
      blockName: 'Block 1',
      students: [
        { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@student.vu.edu.au' },
        { id: 's4400124', name: 'Sara Nguyen', email: 'sara.nguyen@student.vu.edu.au' },
        { id: 's4400125', name: 'John Lee', email: 'john.lee@student.vu.edu.au' }
      ]
    },
    {
      id: 2,
      title: 'Smart Traffic Management System',
      description: 'Create a real-time traffic monitoring and optimization system using IoT sensors and predictive analytics.',
      year: 2026,
      semester: 'Semester 1',
      blockId: '2026-s1-b1',
      blockName: 'Block 1',
      students: [
        { id: 's4400126', name: 'Emma Wilson', email: 'emma.wilson@student.vu.edu.au' },
        { id: 's4400127', name: 'James Anderson', email: 'james.anderson@student.vu.edu.au' }
      ]
    },
    {
      id: 3,
      title: 'Healthcare Appointment Scheduler',
      description: 'Build an automated scheduling system for healthcare facilities with intelligent conflict resolution.',
      year: 2026,
      semester: 'Semester 1',
      blockId: '2026-s1-b2',
      blockName: 'Block 2',
      students: [
        { id: 's4400128', name: 'Sophia Martinez', email: 'sophia.martinez@student.vu.edu.au' },
        { id: 's4400129', name: 'David Chen', email: 'david.chen@student.vu.edu.au' },
        { id: 's4400130', name: 'Olivia Brown', email: 'olivia.brown@student.vu.edu.au' }
      ]
    },
    {
      id: 4,
      title: 'E-Commerce Recommendation Engine',
      description: 'Design and implement a personalized product recommendation system using collaborative filtering.',
      year: 2025,
      semester: 'Semester 2',
      blockId: '2025-s2-b3',
      blockName: 'Block 3',
      students: [
        { id: 's4400131', name: 'Michael Zhang', email: 'michael.zhang@student.vu.edu.au' },
        { id: 's4400132', name: 'Emily Davis', email: 'emily.davis@student.vu.edu.au' }
      ]
    },
    {
      id: 5,
      title: 'Blockchain Supply Chain Tracker',
      description: 'Develop a transparent supply chain tracking system using blockchain technology.',
      year: 2025,
      semester: 'Semester 2',
      blockId: '2025-s2-b4',
      blockName: 'Block 4',
      students: [
        { id: 's4400133', name: 'Daniel Kim', email: 'daniel.kim@student.vu.edu.au' }
      ]
    }
  ];

  // Get blocks for selected semester
  const blocks = selectedSemester ? getBlocksBySemester(selectedYear, selectedSemester as any) : [];

  // Filter projects based on selections
  const filteredProjects = allProjects.filter(project => {
    // Filter by year
    if (project.year !== selectedYear) return false;
    
    // Filter by semester
    if (selectedSemester && project.semester !== selectedSemester) return false;
    
    // Filter by block
    if (selectedBlock && project.blockId !== selectedBlock.id) return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = project.title.toLowerCase().includes(query);
      const matchesDescription = project.description.toLowerCase().includes(query);
      const matchesStudents = project.students.some(s => 
        s.name.toLowerCase().includes(query) || 
        s.id.toLowerCase().includes(query)
      );
      return matchesTitle || matchesDescription || matchesStudents;
    }
    
    return true;
  });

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
              <h1 className="text-gray-900">Modify Projects</h1>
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
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Filters Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-purple-600" />
            <h2 className="text-gray-900">Filter Projects</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Year Filter */}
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

            {/* Semester Filter */}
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
                <option value="">All Semesters</option>
                {getSemestersForYear(selectedYear).map((semester) => (
                  <option key={semester} value={semester}>{semester}</option>
                ))}
              </select>
            </div>

            {/* Block Filter */}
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
                <option value="">All Blocks</option>
                {blocks.map((block) => (
                  <option key={block.id} value={block.id}>{block.name}</option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div>
              <label className="text-sm text-gray-700 mb-2 block">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Title, student..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredProjects.length}</span> project{filteredProjects.length !== 1 ? 's' : ''} 
              {selectedSemester && <span> in {selectedSemester}</span>}
              {selectedBlock && <span>, {selectedBlock.name}</span>}
              {searchQuery && <span> matching "{searchQuery}"</span>}
            </p>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => {
              const blockStatus = selectedBlock ? getBlockStatus(selectedBlock) : null;
              
              return (
                <div
                  key={project.id}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-gray-900">{project.title}</h3>
                        {blockStatus && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            blockStatus === 'current'
                              ? 'bg-green-100 text-green-700'
                              : blockStatus === 'upcoming'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {blockStatus === 'current' ? 'Current' : blockStatus === 'upcoming' ? 'Upcoming' : 'Past'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                    </div>
                    <button
                      onClick={() => onEditProject(project)}
                      className="ml-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                  </div>

                  {/* Academic Period */}
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      {project.year} • {project.semester} • {project.blockName}
                    </span>
                    {selectedBlock && (
                      <span className="text-xs text-gray-500">
                        ({formatBlockDateRange(selectedBlock)})
                      </span>
                    )}
                  </div>

                  {/* Team Members */}
                  <div className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-700 mb-2">
                        Team ({project.students.length} student{project.students.length !== 1 ? 's' : ''}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.students.map((student) => (
                          <div
                            key={student.id}
                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg"
                          >
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="w-3 h-3 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-xs text-gray-900">{student.name}</p>
                              <p className="text-xs text-gray-600">{student.id}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-gray-900 mb-2">No Projects Found</h3>
              <p className="text-sm text-gray-600 mb-4">
                {searchQuery 
                  ? `No projects match your search "${searchQuery}"`
                  : `No projects found for ${selectedYear}${selectedSemester ? `, ${selectedSemester}` : ''}${selectedBlock ? `, ${selectedBlock.name}` : ''}`
                }
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBlock(null);
                }}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
