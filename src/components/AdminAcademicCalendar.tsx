import { GraduationCap, ArrowLeft, Calendar, Plus, Edit, Trash2, Save, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';

interface AdminAcademicCalendarProps {
  onBack: () => void;
}

type BlockType = 'undergraduate' | 'postgraduate';

interface Block {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  weeks: number;
}

interface Semester {
  id: string;
  name: string;
  blocks: Block[];
}

interface AcademicYear {
  year: number;
  blockType: BlockType;
  semesters: Semester[];
}

interface CurrentPeriod {
  year: number;
  semesterId: string;
  blockId: string;
}

export function AdminAcademicCalendar({ onBack }: AdminAcademicCalendarProps) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [editingYear, setEditingYear] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  // Mock current period (in real app, this would be fetched from backend)
  const [currentPeriod, setCurrentPeriod] = useState<CurrentPeriod>({
    year: 2026,
    semesterId: 's1',
    blockId: 'b1'
  });

  // Mock academic calendars (in real app, this would be fetched from API)
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([
    {
      year: 2026,
      blockType: 'undergraduate',
      semesters: [
        {
          id: 's1',
          name: 'Semester 1',
          blocks: [
            { id: 'b1', name: 'Block 1', startDate: '2026-02-23', endDate: '2026-03-22', weeks: 4 },
            { id: 'b2', name: 'Block 2', startDate: '2026-03-23', endDate: '2026-04-19', weeks: 4 },
            { id: 'b3', name: 'Block 3', startDate: '2026-04-27', endDate: '2026-05-24', weeks: 4 },
            { id: 'b4', name: 'Block 4', startDate: '2026-05-25', endDate: '2026-06-21', weeks: 4 }
          ]
        },
        {
          id: 's2',
          name: 'Semester 2',
          blocks: [
            { id: 'b5', name: 'Block 1', startDate: '2026-07-20', endDate: '2026-08-16', weeks: 4 },
            { id: 'b6', name: 'Block 2', startDate: '2026-08-17', endDate: '2026-09-13', weeks: 4 },
            { id: 'b7', name: 'Block 3', startDate: '2026-09-21', endDate: '2026-10-18', weeks: 4 },
            { id: 'b8', name: 'Block 4', startDate: '2026-10-19', endDate: '2026-11-15', weeks: 4 }
          ]
        },
        {
          id: 'summer',
          name: 'Summer',
          blocks: [
            { id: 'summer-b1', name: 'Summer Block', startDate: '2026-11-23', endDate: '2027-01-17', weeks: 8 }
          ]
        }
      ]
    },
    {
      year: 2025,
      blockType: 'postgraduate',
      semesters: [
        {
          id: 'all',
          name: 'Postgraduate Year',
          blocks: [
            { id: 'pg-b1', name: 'Block 1', startDate: '2025-01-13', endDate: '2025-03-09', weeks: 8 },
            { id: 'pg-b2', name: 'Block 2', startDate: '2025-03-17', endDate: '2025-05-11', weeks: 8 },
            { id: 'pg-b3', name: 'Block 3', startDate: '2025-05-19', endDate: '2025-07-13', weeks: 8 },
            { id: 'pg-b4', name: 'Block 4', startDate: '2025-08-04', endDate: '2025-09-28', weeks: 8 },
            { id: 'pg-b5', name: 'Block 5', startDate: '2025-10-06', endDate: '2025-11-30', weeks: 8 }
          ]
        }
      ]
    }
  ]);

  const [newYearData, setNewYearData] = useState({
    year: 2027,
    blockType: 'undergraduate' as BlockType
  });

  const selectedYearData = academicYears.find(ay => ay.year === selectedYear);

  const handleSetCurrent = (year: number, semesterId: string, blockId: string) => {
    setCurrentPeriod({ year, semesterId, blockId });
    setSaveStatus('saving');
    
    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const handleCreateYear = () => {
    // Create default calendar based on block type
    const newYear: AcademicYear = {
      year: newYearData.year,
      blockType: newYearData.blockType,
      semesters: newYearData.blockType === 'undergraduate' 
        ? [
            {
              id: 's1',
              name: 'Semester 1',
              blocks: [
                { id: 'b1', name: 'Block 1', startDate: '', endDate: '', weeks: 4 },
                { id: 'b2', name: 'Block 2', startDate: '', endDate: '', weeks: 4 },
                { id: 'b3', name: 'Block 3', startDate: '', endDate: '', weeks: 4 },
                { id: 'b4', name: 'Block 4', startDate: '', endDate: '', weeks: 4 }
              ]
            },
            {
              id: 's2',
              name: 'Semester 2',
              blocks: [
                { id: 'b5', name: 'Block 1', startDate: '', endDate: '', weeks: 4 },
                { id: 'b6', name: 'Block 2', startDate: '', endDate: '', weeks: 4 },
                { id: 'b7', name: 'Block 3', startDate: '', endDate: '', weeks: 4 },
                { id: 'b8', name: 'Block 4', startDate: '', endDate: '', weeks: 4 }
              ]
            },
            {
              id: 'summer',
              name: 'Summer',
              blocks: [
                { id: 'summer-b1', name: 'Summer Block', startDate: '', endDate: '', weeks: 8 }
              ]
            }
          ]
        : [
            {
              id: 'all',
              name: 'Postgraduate Year',
              blocks: [
                { id: 'pg-b1', name: 'Block 1', startDate: '', endDate: '', weeks: 8 },
                { id: 'pg-b2', name: 'Block 2', startDate: '', endDate: '', weeks: 8 },
                { id: 'pg-b3', name: 'Block 3', startDate: '', endDate: '', weeks: 8 },
                { id: 'pg-b4', name: 'Block 4', startDate: '', endDate: '', weeks: 8 },
                { id: 'pg-b5', name: 'Block 5', startDate: '', endDate: '', weeks: 8 }
              ]
            }
          ]
    };

    setAcademicYears([...academicYears, newYear].sort((a, b) => b.year - a.year));
    setShowCreateForm(false);
    setSelectedYear(newYear.year);
    setEditingYear(newYear.year);
  };

  const handleUpdateBlock = (semesterId: string, blockId: string, field: 'startDate' | 'endDate', value: string) => {
    if (!selectedYearData || editingYear !== selectedYear) return;

    const updatedYears = academicYears.map(ay => {
      if (ay.year === selectedYear) {
        return {
          ...ay,
          semesters: ay.semesters.map(sem => {
            if (sem.id === semesterId) {
              return {
                ...sem,
                blocks: sem.blocks.map(block => {
                  if (block.id === blockId) {
                    return { ...block, [field]: value };
                  }
                  return block;
                })
              };
            }
            return sem;
          })
        };
      }
      return ay;
    });

    setAcademicYears(updatedYears);
  };

  const handleSaveChanges = () => {
    setSaveStatus('saving');
    
    // Simulate API call
    setTimeout(() => {
      setSaveStatus('success');
      setEditingYear(null);
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Not set';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const isCurrentBlock = (year: number, semesterId: string, blockId: string) => {
    return currentPeriod.year === year && 
           currentPeriod.semesterId === semesterId && 
           currentPeriod.blockId === blockId;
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
              <h1 className="text-gray-900">Academic Calendar Management</h1>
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
        {/* Current Period Indicator */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-6 h-6 text-green-600" />
            <h2 className="text-gray-900">Current Active Period</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-green-100 rounded-lg">
              <p className="text-sm text-green-700">Year: <span className="font-semibold">{currentPeriod.year}</span></p>
            </div>
            <div className="px-4 py-2 bg-green-100 rounded-lg">
              <p className="text-sm text-green-700">
                Semester: <span className="font-semibold">
                  {academicYears.find(ay => ay.year === currentPeriod.year)?.semesters.find(s => s.id === currentPeriod.semesterId)?.name || 'Not set'}
                </span>
              </p>
            </div>
            <div className="px-4 py-2 bg-green-100 rounded-lg">
              <p className="text-sm text-green-700">
                Block: <span className="font-semibold">
                  {academicYears.find(ay => ay.year === currentPeriod.year)?.semesters.find(s => s.id === currentPeriod.semesterId)?.blocks.find(b => b.id === currentPeriod.blockId)?.name || 'Not set'}
                </span>
              </p>
            </div>
          </div>
          <p className="text-xs text-green-600 mt-3">This is the default period shown across all dashboards. Users can still view other periods.</p>
        </div>

        {/* Year Selection and Actions */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <label className="text-sm text-gray-700">Select Year:</label>
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(Number(e.target.value));
                  setEditingYear(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {academicYears.map(ay => (
                  <option key={ay.year} value={ay.year}>
                    {ay.year} ({ay.blockType === 'undergraduate' ? 'Undergraduate - 4 week blocks' : 'Postgraduate - 8 week blocks'})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              {editingYear === selectedYear ? (
                <>
                  <button
                    onClick={handleSaveChanges}
                    disabled={saveStatus === 'saving'}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      saveStatus === 'success'
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {saveStatus === 'saving' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : saveStatus === 'success' ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Saved!</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setEditingYear(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditingYear(selectedYear)}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Calendar</span>
                </button>
              )}
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Year</span>
              </button>
            </div>
          </div>
        </div>

        {/* Create New Year Form */}
        {showCreateForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="text-gray-900 mb-4">Create New Academic Year</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Year</label>
                <input
                  type="number"
                  value={newYearData.year}
                  onChange={(e) => setNewYearData({ ...newYearData, year: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Block Type</label>
                <select
                  value={newYearData.blockType}
                  onChange={(e) => setNewYearData({ ...newYearData, blockType: e.target.value as BlockType })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="undergraduate">Undergraduate (4-week blocks, 2 semesters + summer)</option>
                  <option value="postgraduate">Postgraduate (8-week blocks, 5 blocks per year)</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCreateYear}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Create Year
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Calendar Display */}
        {selectedYearData && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-700">
                <span className="font-semibold">{selectedYearData.year}</span> - {' '}
                {selectedYearData.blockType === 'undergraduate' 
                  ? 'Undergraduate Model: 4-week blocks, 2 semesters (8 blocks) + summer/winter periods'
                  : 'Postgraduate Model: 8-week blocks (approximately 2 months), 5 blocks per year'
                }
              </p>
            </div>

            {selectedYearData.semesters.map(semester => (
              <div key={semester.id} className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-gray-900 mb-4">{semester.name}</h3>
                <div className="space-y-3">
                  {semester.blocks.map(block => {
                    const isCurrent = isCurrentBlock(selectedYearData.year, semester.id, block.id);
                    const isEditing = editingYear === selectedYear;

                    return (
                      <div
                        key={block.id}
                        className={`border rounded-lg p-4 ${
                          isCurrent 
                            ? 'border-green-300 bg-green-50' 
                            : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-gray-900">{block.name}</h4>
                              <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                                {block.weeks} weeks
                              </span>
                              {isCurrent && (
                                <span className="text-xs px-2 py-1 bg-green-600 text-white rounded-full flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  Current
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-xs text-gray-600 mb-1 block">Start Date</label>
                                {isEditing ? (
                                  <input
                                    type="date"
                                    value={block.startDate}
                                    onChange={(e) => handleUpdateBlock(semester.id, block.id, 'startDate', e.target.value)}
                                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                ) : (
                                  <p className="text-sm text-gray-900">{formatDate(block.startDate)}</p>
                                )}
                              </div>
                              <div>
                                <label className="text-xs text-gray-600 mb-1 block">End Date</label>
                                {isEditing ? (
                                  <input
                                    type="date"
                                    value={block.endDate}
                                    onChange={(e) => handleUpdateBlock(semester.id, block.id, 'endDate', e.target.value)}
                                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                ) : (
                                  <p className="text-sm text-gray-900">{formatDate(block.endDate)}</p>
                                )}
                              </div>
                            </div>
                          </div>

                          {!isCurrent && !isEditing && block.startDate && block.endDate && (
                            <button
                              onClick={() => handleSetCurrent(selectedYearData.year, semester.id, block.id)}
                              className="ml-4 px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Set as Current
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
