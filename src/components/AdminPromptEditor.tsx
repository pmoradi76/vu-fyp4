import { GraduationCap, ArrowLeft, Save, Plus, CheckCircle, History, Star, Eye, Code } from 'lucide-react';
import { useState } from 'react';

interface AdminPromptEditorProps {
  onBack: () => void;
}

type PromptType = 'session' | 'planning' | 'end-session';

interface Variable {
  name: string;
  description: string;
  example: string;
}

interface PromptVersion {
  id: string;
  version: string;
  content: string;
  variables: Variable[];
  createdAt: string;
  createdBy: string;
  isActive: boolean;
  changes: string;
}

interface Prompt {
  type: PromptType;
  typeName: string;
  activeVersion: string;
  versions: PromptVersion[];
}

export function AdminPromptEditor({ onBack }: AdminPromptEditorProps) {
  const [selectedType, setSelectedType] = useState<PromptType>('session');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [viewingVersion, setViewingVersion] = useState<string | null>(null);
  
  // Mock prompts data
  const [prompts, setPrompts] = useState<Prompt[]>([
    {
      type: 'session',
      typeName: 'Session Progress Review',
      activeVersion: 'v1.2',
      versions: [
        {
          id: 'sp-v1.2',
          version: 'v1.2',
          content: `You are an expert academic supervisor providing constructive feedback on student project progress.

Review the student's session update and provide feedback based on:
- Progress made since last session: {{progress_description}}
- Challenges encountered: {{challenges}}
- Next steps planned: {{next_steps}}
- Project context: {{project_title}}
- Session number: {{session_number}} of {{total_sessions}}

Provide feedback that is:
1. Specific and actionable
2. Encouraging and supportive
3. Focused on learning outcomes
4. Aligned with project goals

Start with positive observations, then provide constructive suggestions for improvement.`,
          variables: [
            { name: 'progress_description', description: 'Description of work completed', example: 'Completed database schema design and initial API endpoints' },
            { name: 'challenges', description: 'Challenges or blockers encountered', example: 'Difficulty integrating third-party authentication service' },
            { name: 'next_steps', description: 'Planned activities for next period', example: 'Implement user authentication and begin frontend development' },
            { name: 'project_title', description: 'Title of the project', example: 'AI-Driven Energy Optimisation System' },
            { name: 'session_number', description: 'Current session number', example: '3' },
            { name: 'total_sessions', description: 'Total number of sessions', example: '11' }
          ],
          createdAt: '2026-01-05T10:30:00Z',
          createdBy: 'Admin User',
          isActive: true,
          changes: 'Added specific guidance on feedback structure and tone'
        },
        {
          id: 'sp-v1.1',
          version: 'v1.1',
          content: `Review the student's session progress and provide constructive feedback.

Consider:
- What they accomplished: {{progress_description}}
- Challenges: {{challenges}}
- Next steps: {{next_steps}}

Provide specific, actionable feedback that encourages continued progress.`,
          variables: [
            { name: 'progress_description', description: 'Description of work completed', example: 'Completed database schema design' },
            { name: 'challenges', description: 'Challenges encountered', example: 'API integration issues' },
            { name: 'next_steps', description: 'Planned next steps', example: 'Frontend development' }
          ],
          createdAt: '2025-12-10T14:20:00Z',
          createdBy: 'Admin User',
          isActive: false,
          changes: 'Simplified structure and reduced length'
        },
        {
          id: 'sp-v1.0',
          version: 'v1.0',
          content: `Provide feedback on student progress for session {{session_number}}.

Progress: {{progress_description}}`,
          variables: [
            { name: 'progress_description', description: 'Progress description', example: 'Made good progress' },
            { name: 'session_number', description: 'Session number', example: '3' }
          ],
          createdAt: '2025-11-15T09:00:00Z',
          createdBy: 'System',
          isActive: false,
          changes: 'Initial version'
        }
      ]
    },
    {
      type: 'planning',
      typeName: 'Session Planning',
      activeVersion: 'v1.1',
      versions: [
        {
          id: 'pl-v1.1',
          version: 'v1.1',
          content: `You are an expert academic supervisor helping students plan their project session activities.

Review the student's session plan:
- Planned activities: {{planned_activities}}
- Expected outcomes: {{expected_outcomes}}
- Resources needed: {{resources_needed}}
- Time allocation: {{time_allocation}}
- Project context: {{project_title}}
- Session: {{session_number}} of {{total_sessions}}

Provide guidance that:
1. Validates realistic scope for the session timeframe
2. Suggests improvements to the plan
3. Highlights potential risks or dependencies
4. Recommends additional resources if needed
5. Aligns activities with project milestones

Be supportive and help students refine their planning approach.`,
          variables: [
            { name: 'planned_activities', description: 'Activities planned for this session', example: 'Design user interface mockups, set up development environment' },
            { name: 'expected_outcomes', description: 'Expected deliverables or outcomes', example: 'Complete UI designs for 3 main screens' },
            { name: 'resources_needed', description: 'Required resources or tools', example: 'Figma access, React documentation' },
            { name: 'time_allocation', description: 'Estimated time for activities', example: '10 hours total: 6h design, 4h setup' },
            { name: 'project_title', description: 'Project title', example: 'Smart Traffic Management System' },
            { name: 'session_number', description: 'Session number', example: '2' },
            { name: 'total_sessions', description: 'Total sessions', example: '11' }
          ],
          createdAt: '2025-12-20T11:15:00Z',
          createdBy: 'Admin User',
          isActive: true,
          changes: 'Enhanced with time management and resource guidance'
        },
        {
          id: 'pl-v1.0',
          version: 'v1.0',
          content: `Review the student's session planning:

Activities: {{planned_activities}}
Outcomes: {{expected_outcomes}}

Provide feedback on their plan.`,
          variables: [
            { name: 'planned_activities', description: 'Planned activities', example: 'Design mockups' },
            { name: 'expected_outcomes', description: 'Expected outcomes', example: 'Complete designs' }
          ],
          createdAt: '2025-11-15T09:00:00Z',
          createdBy: 'System',
          isActive: false,
          changes: 'Initial version'
        }
      ]
    },
    {
      type: 'end-session',
      typeName: 'End of Session Report',
      activeVersion: 'v1.0',
      versions: [
        {
          id: 'es-v1.0',
          version: 'v1.0',
          content: `You are an expert academic supervisor reviewing a student's end-of-session report.

Review the final session report:
- Overall project achievements: {{achievements}}
- Final deliverables: {{deliverables}}
- Lessons learned: {{lessons_learned}}
- Challenges overcome: {{challenges_overcome}}
- Self-assessment: {{self_assessment}}
- Project: {{project_title}}

Provide comprehensive feedback that:
1. Acknowledges the overall project journey
2. Highlights key accomplishments
3. Reflects on growth and learning
4. Provides constructive feedback for future projects
5. Assesses the quality of deliverables

Be encouraging and help students understand the value of their learning experience.`,
          variables: [
            { name: 'achievements', description: 'Overall project achievements', example: 'Successfully deployed functional energy monitoring system' },
            { name: 'deliverables', description: 'Final project deliverables', example: 'Working application, documentation, presentation' },
            { name: 'lessons_learned', description: 'Key lessons learned', example: 'Importance of early testing and user feedback' },
            { name: 'challenges_overcome', description: 'Major challenges overcome', example: 'Resolved scalability issues through code optimization' },
            { name: 'self_assessment', description: 'Student self-assessment', example: 'Confident in technical skills, need to improve time management' },
            { name: 'project_title', description: 'Project title', example: 'AI-Driven Energy Optimisation System' }
          ],
          createdAt: '2025-11-15T09:00:00Z',
          createdBy: 'System',
          isActive: true,
          changes: 'Initial version'
        }
      ]
    }
  ]);

  // New prompt creation form
  const [newPrompt, setNewPrompt] = useState({
    content: '',
    variables: [] as Variable[],
    changes: ''
  });

  const [newVariable, setNewVariable] = useState<Variable>({
    name: '',
    description: '',
    example: ''
  });

  const getCurrentPrompt = () => {
    return prompts.find(p => p.type === selectedType);
  };

  const getCurrentVersion = () => {
    const prompt = getCurrentPrompt();
    if (viewingVersion) {
      return prompt?.versions.find(v => v.id === viewingVersion);
    }
    return prompt?.versions.find(v => v.isActive);
  };

  const handleCreatePrompt = () => {
    const prompt = getCurrentPrompt();
    if (!prompt) return;

    const newVersion: PromptVersion = {
      id: `${selectedType}-v${Date.now()}`,
      version: `v${prompt.versions.length + 1}.0`,
      content: newPrompt.content,
      variables: newPrompt.variables,
      createdAt: new Date().toISOString(),
      createdBy: 'Admin User',
      isActive: false,
      changes: newPrompt.changes
    };

    setPrompts(prompts.map(p => {
      if (p.type === selectedType) {
        return {
          ...p,
          versions: [...p.versions, newVersion]
        };
      }
      return p;
    }));

    setShowCreateForm(false);
    setNewPrompt({ content: '', variables: [], changes: '' });
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleSetActive = (versionId: string) => {
    const prompt = getCurrentPrompt();
    if (!prompt) return;

    const version = prompt.versions.find(v => v.id === versionId);
    if (!version) return;

    setPrompts(prompts.map(p => {
      if (p.type === selectedType) {
        return {
          ...p,
          activeVersion: version.version,
          versions: p.versions.map(v => ({
            ...v,
            isActive: v.id === versionId
          }))
        };
      }
      return p;
    }));

    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  };

  const handleAddVariable = () => {
    if (!newVariable.name) return;
    
    setNewPrompt({
      ...newPrompt,
      variables: [...newPrompt.variables, newVariable]
    });
    
    setNewVariable({ name: '', description: '', example: '' });
  };

  const handleRemoveVariable = (index: number) => {
    setNewPrompt({
      ...newPrompt,
      variables: newPrompt.variables.filter((_, i) => i !== index)
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-AU', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const currentVersion = getCurrentVersion();
  const currentPrompt = getCurrentPrompt();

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
              <h1 className="text-gray-900">LLM Prompt Editor</h1>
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
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Save Status Banner */}
        {saveStatus === 'success' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-700">Changes saved successfully!</p>
          </div>
        )}

        {/* Prompt Type Selection */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h2 className="text-gray-900 mb-4">Select Prompt Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {prompts.map((prompt) => (
              <button
                key={prompt.type}
                onClick={() => {
                  setSelectedType(prompt.type);
                  setViewingVersion(null);
                  setShowCreateForm(false);
                }}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedType === prompt.type
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <h3 className={`mb-2 ${selectedType === prompt.type ? 'text-indigo-900' : 'text-gray-900'}`}>
                  {prompt.typeName}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Active: {prompt.activeVersion}
                  </span>
                  <span className="text-xs text-gray-600">
                    {prompt.versions.length} versions
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Prompt Editor */}
          <div className="lg:col-span-2 space-y-6">
            {!showCreateForm ? (
              <>
                {/* Current/Viewing Prompt Display */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-gray-900 mb-1">
                        {viewingVersion ? 'Viewing Version' : 'Active Prompt'}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {currentVersion?.version} • {currentVersion && formatDate(currentVersion.createdAt)}
                        {currentVersion?.isActive && (
                          <span className="ml-2 text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                            Active
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowCreateForm(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Version</span>
                    </button>
                  </div>

                  <div className="mb-4">
                    <label className="text-sm text-gray-700 mb-2 block">Prompt Content</label>
                    <textarea
                      value={currentVersion?.content || ''}
                      readOnly
                      className="w-full h-80 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 text-sm font-mono resize-none"
                    />
                  </div>

                  {/* Variables Display */}
                  {currentVersion && currentVersion.variables.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Code className="w-4 h-4 text-purple-600" />
                        <label className="text-sm text-gray-700">Variables Used</label>
                      </div>
                      <div className="space-y-2">
                        {currentVersion.variables.map((variable, index) => (
                          <div key={index} className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <code className="text-sm text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                                {`{{${variable.name}}}`}
                              </code>
                            </div>
                            <p className="text-xs text-gray-700 mb-1">{variable.description}</p>
                            <p className="text-xs text-gray-600">
                              <span className="text-gray-500">Example:</span> {variable.example}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Set as Active Button */}
                  {viewingVersion && !currentVersion?.isActive && (
                    <button
                      onClick={() => handleSetActive(currentVersion?.id || '')}
                      className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Star className="w-4 h-4" />
                      <span>Set as Active Prompt</span>
                    </button>
                  )}
                </div>

                {/* Version Info */}
                {currentVersion && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-sm text-blue-900 mb-2">Version Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-blue-700">Created by:</span>
                        <span className="text-blue-900">{currentVersion.createdBy}</span>
                      </div>
                      <div className="flex items-start justify-between">
                        <span className="text-blue-700">Changes:</span>
                        <span className="text-blue-900 text-right max-w-xs">{currentVersion.changes}</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Create New Prompt Form */
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900">Create New Prompt Version</h3>
                  <button
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewPrompt({ content: '', variables: [], changes: '' });
                    }}
                    className="text-sm text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                </div>

                {/* Prompt Content */}
                <div className="mb-4">
                  <label className="text-sm text-gray-700 mb-2 block">Prompt Content *</label>
                  <textarea
                    value={newPrompt.content}
                    onChange={(e) => setNewPrompt({ ...newPrompt, content: e.target.value })}
                    placeholder="Enter your prompt here. Use {{variable_name}} syntax for variables..."
                    className="w-full h-80 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm font-mono resize-none"
                  />
                </div>

                {/* Variables Section */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Code className="w-4 h-4 text-purple-600" />
                    <label className="text-sm text-gray-700">Define Variables</label>
                  </div>

                  {/* Existing Variables */}
                  {newPrompt.variables.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {newPrompt.variables.map((variable, index) => (
                        <div key={index} className="bg-purple-50 border border-purple-200 rounded-lg p-3 flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <code className="text-sm text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                                {`{{${variable.name}}}`}
                              </code>
                            </div>
                            <p className="text-xs text-gray-700 mb-1">{variable.description}</p>
                            <p className="text-xs text-gray-600">Example: {variable.example}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveVariable(index)}
                            className="text-red-600 hover:text-red-700 text-sm ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Variable */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                    <input
                      type="text"
                      value={newVariable.name}
                      onChange={(e) => setNewVariable({ ...newVariable, name: e.target.value.replace(/\s+/g, '_') })}
                      placeholder="Variable name (e.g., project_title)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                    <input
                      type="text"
                      value={newVariable.description}
                      onChange={(e) => setNewVariable({ ...newVariable, description: e.target.value })}
                      placeholder="Description"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                    <input
                      type="text"
                      value={newVariable.example}
                      onChange={(e) => setNewVariable({ ...newVariable, example: e.target.value })}
                      placeholder="Example value"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                    <button
                      onClick={handleAddVariable}
                      disabled={!newVariable.name}
                      className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                    >
                      Add Variable
                    </button>
                  </div>
                </div>

                {/* Change Description */}
                <div className="mb-4">
                  <label className="text-sm text-gray-700 mb-2 block">Version Changes *</label>
                  <input
                    type="text"
                    value={newPrompt.changes}
                    onChange={(e) => setNewPrompt({ ...newPrompt, changes: e.target.value })}
                    placeholder="Describe what changed in this version..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                {/* Create Button */}
                <button
                  onClick={handleCreatePrompt}
                  disabled={!newPrompt.content || !newPrompt.changes}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Save className="w-5 h-5" />
                  <span>Create New Version</span>
                </button>
              </div>
            )}
          </div>

          {/* Version History Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
              <div className="flex items-center gap-2 mb-4">
                <History className="w-5 h-5 text-gray-700" />
                <h3 className="text-gray-900">Version History</h3>
              </div>

              <div className="space-y-2">
                {currentPrompt?.versions.map((version) => (
                  <button
                    key={version.id}
                    onClick={() => {
                      setViewingVersion(version.id);
                      setShowCreateForm(false);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      viewingVersion === version.id
                        ? 'border-indigo-300 bg-indigo-50'
                        : version.isActive
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm ${
                        viewingVersion === version.id ? 'text-indigo-900' :
                        version.isActive ? 'text-green-900' : 'text-gray-900'
                      }`}>
                        {version.version}
                      </span>
                      {version.isActive && (
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-green-600 text-white rounded-full">
                          <Star className="w-3 h-3" />
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{version.changes}</p>
                    <p className="text-xs text-gray-500">{formatDate(version.createdAt)}</p>
                  </button>
                ))}
              </div>

              {currentPrompt && currentPrompt.versions.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No versions yet</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
