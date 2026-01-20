import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { SupervisorDashboard } from './components/SupervisorDashboard';
import { SupervisorProjectCreation } from './components/SupervisorProjectCreation';
import { SupervisorProjectBulkUpload } from './components/SupervisorProjectBulkUpload';
import { SupervisorProjectList } from './components/SupervisorProjectList';
import { SupervisorDefaultSessions } from './components/SupervisorDefaultSessions';
import { SupervisorSessionManagement } from './components/SupervisorSessionManagement';
import { SupervisorSessionGuidelines } from './components/SupervisorSessionGuidelines';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { SessionManagement } from './components/SessionManagement';
import { ActivityReview } from './components/ActivityReview';
import { SessionOverview } from './components/SessionOverview';
import { ActivitySubmission } from './components/ActivitySubmission';
import { FeedbackPage } from './components/FeedbackPage';
import { SessionHistory } from './components/SessionHistory';
import { LandingPage } from './components/LandingPage';
import { AllStudentsView } from './components/AllStudentsView';
import { StudentFullHistoryPage } from './components/StudentFullHistoryPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminProjectUpload } from './components/AdminProjectUpload';
import { AdminUserManagement } from './components/AdminUserManagement';
import { AdminLLMConfig } from './components/AdminLLMConfig';
import { AdminLLMMonitoring } from './components/AdminLLMMonitoring';
import { AdminPromptEditor } from './components/AdminPromptEditor';
import { AdminAcademicCalendar } from './components/AdminAcademicCalendar';
import { GraduationCap } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'student' | 'supervisor' | 'admin'>('student');
  const [selectedSession, setSelectedSession] = useState<number | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<{ sessionId: number; activityTitle: string; revisionRound: number } | null>(null);
  const [feedbackData, setFeedbackData] = useState<{ sessionId: number; activityTitle: string; submission: string; files: File[]; revisionRound: number } | null>(null);
  const [viewingHistory, setViewingHistory] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [managingSession, setManagingSession] = useState<{ projectId: number; sessionId: number } | null>(null);
  const [reviewingActivity, setReviewingActivity] = useState<{ projectId: number; sessionId: number; activityName: string } | null>(null);
  const [viewingAllStudents, setViewingAllStudents] = useState(false);
  const [selectedStudentHistory, setSelectedStudentHistory] = useState<string | null>(null);
  const [adminView, setAdminView] = useState<'dashboard' | 'projects' | 'users' | 'llm-config' | 'llm-monitor' | 'prompts' | 'calendar'>('dashboard');
  const [supervisorView, setSupervisorView] = useState<'dashboard' | 'create-project' | 'bulk-upload' | 'modify-projects' | 'edit-project' | 'default-sessions'>('dashboard');
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [editingProjectData, setEditingProjectData] = useState<any>(null);
  const [supervisorManagingActivity, setSupervisorManagingActivity] = useState<{ sessionNumber: number; sessionTitle: string; activityType: 'planning' | 'progress' | 'report' } | null>(null);
  const [configuringGuidelines, setConfiguringGuidelines] = useState<{ projectId: number; sessionId: number; sessionTitle: string } | null>(null);

  const handleLogin = (role: 'student' | 'supervisor' | 'admin') => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('student');
    setSelectedSession(null);
    setSelectedActivity(null);
    setFeedbackData(null);
    setViewingHistory(null);
    setSelectedProject(null);
    setManagingSession(null);
    setReviewingActivity(null);
    setViewingAllStudents(false);
    setSelectedStudentHistory(null);
    setShowLanding(true);
  };

  const handleSessionClick = (sessionId: number) => {
    setSelectedSession(sessionId);
  };

  const handleActivityClick = (projectId: number, sessionId: number, activityName: string) => {
    setReviewingActivity({ projectId, sessionId, activityName });
  };

  const handleStudentActivityClick = (sessionId: number, activityTitle: string) => {
    setSelectedActivity({ sessionId, activityTitle, revisionRound: 0 });
  };

  const handleSubmission = (sessionId: number, activityTitle: string, submission: string, files: File[]) => {
    // Calculate current round based on either feedbackData or selectedActivity
    const currentRound = selectedActivity && selectedActivity.revisionRound > 0 
      ? selectedActivity.revisionRound + 1 
      : (feedbackData ? feedbackData.revisionRound + 1 : 1);
    setFeedbackData({ sessionId, activityTitle, submission, files, revisionRound: currentRound });
    setSelectedActivity(null);
  };

  const handleRevise = () => {
    if (feedbackData) {
      setSelectedActivity({ 
        sessionId: feedbackData.sessionId, 
        activityTitle: feedbackData.activityTitle,
        revisionRound: feedbackData.revisionRound
      });
      setFeedbackData(null); // Clear feedback to show submission form
    }
  };

  const handleBackToDashboard = () => {
    setSelectedSession(null);
    setFeedbackData(null);
  };

  const handleBackToSession = () => {
    setSelectedActivity(null);
    setFeedbackData(null);
  };

  const handleReturnToDashboard = () => {
    setSelectedSession(null);
    setSelectedActivity(null);
    setFeedbackData(null);
    setViewingHistory(null);
  };

  const handleViewHistory = (sessionId: number) => {
    setViewingHistory(sessionId);
  };

  const handleBackFromHistory = () => {
    setViewingHistory(null);
  };

  const handleProjectClick = (projectId: number) => {
    setSelectedProject(projectId);
  };

  const handleBackToSupervisorDashboard = () => {
    setSelectedProject(null);
    setManagingSession(null);
    setReviewingActivity(null);
    setViewingAllStudents(false);
    setSelectedStudentHistory(null);
  };

  const handleManageSession = (projectId: number, sessionId: number) => {
    setManagingSession({ projectId, sessionId });
  };

  const handleBackToProject = () => {
    setManagingSession(null);
    setReviewingActivity(null);
  };

  const handleBackToSessionManagement = () => {
    setReviewingActivity(null);
  };

  const handleViewAllStudents = () => {
    setViewingAllStudents(true);
  };

  const handleStudentHistoryClick = (studentId: string) => {
    setSelectedStudentHistory(studentId);
  };

  const handleBackToAllStudents = () => {
    setSelectedStudentHistory(null);
  };

  // Student: View activity history
  if (isLoggedIn && userRole === 'student' && viewingHistory !== null) {
    return (
      <SessionHistory
        sessionId={viewingHistory}
        onBack={handleBackFromHistory}
      />
    );
  }

  if (isLoggedIn && feedbackData) {
    return (
      <FeedbackPage
        sessionId={feedbackData.sessionId}
        activityTitle={feedbackData.activityTitle}
        submission={feedbackData.submission}
        files={feedbackData.files}
        revisionRound={feedbackData.revisionRound}
        onRevise={handleRevise}
        onBack={handleBackToSession}
      />
    );
  }

  if (isLoggedIn && selectedActivity) {
    return (
      <ActivitySubmission 
        sessionId={selectedActivity.sessionId}
        activityTitle={selectedActivity.activityTitle}
        revisionRound={selectedActivity.revisionRound}
        onBack={handleBackToSession}
        onSubmit={handleSubmission}
      />
    );
  }

  if (isLoggedIn && selectedSession !== null && selectedActivity === null && feedbackData === null) {
    return (
      <SessionOverview 
        sessionId={selectedSession} 
        onBack={handleBackToDashboard}
        onActivityClick={handleStudentActivityClick}
      />
    );
  }

  if (isLoggedIn) {
    // Supervisor view
    if (userRole === 'supervisor') {
      // Project creation/editing views
      if (supervisorView === 'create-project') {
        return (
          <SupervisorProjectCreation
            onBack={() => setSupervisorView('dashboard')}
          />
        );
      }
      
      if (supervisorView === 'bulk-upload') {
        return (
          <SupervisorProjectBulkUpload
            onBack={() => setSupervisorView('dashboard')}
          />
        );
      }
      
      if (supervisorView === 'modify-projects') {
        return (
          <SupervisorProjectList
            onBack={() => setSupervisorView('dashboard')}
            onEditProject={(project) => {
              setEditingProjectData(project);
              setSupervisorView('edit-project');
            }}
          />
        );
      }
      
      if (supervisorView === 'edit-project' && editingProjectData) {
        return (
          <SupervisorProjectCreation
            onBack={() => {
              setSupervisorView('modify-projects');
              setEditingProjectData(null);
            }}
            existingProject={editingProjectData}
            isEditMode={true}
          />
        );
      }
      
      if (supervisorView === 'default-sessions') {
        return (
          <SupervisorDefaultSessions
            onBack={() => setSupervisorView('dashboard')}
          />
        );
      }
      
      // Student full history view
      if (selectedStudentHistory !== null) {
        return (
          <StudentFullHistoryPage
            studentId={selectedStudentHistory}
            onBack={handleBackToAllStudents}
          />
        );
      }
      
      // All students view
      if (viewingAllStudents) {
        return (
          <AllStudentsView
            onBack={handleBackToSupervisorDashboard}
            onStudentClick={handleStudentHistoryClick}
          />
        );
      }
      
      // Activity review
      if (reviewingActivity !== null) {
        return (
          <ActivityReview
            projectId={reviewingActivity.projectId}
            sessionId={reviewingActivity.sessionId}
            activityName={reviewingActivity.activityName}
            onBack={handleBackToSessionManagement}
          />
        );
      }
      
      // Supervisor activity management (new multi-round feedback system)
      if (supervisorManagingActivity !== null) {
        return (
          <SupervisorSessionManagement
            sessionNumber={supervisorManagingActivity.sessionNumber}
            sessionTitle={supervisorManagingActivity.sessionTitle}
            activityType={supervisorManagingActivity.activityType}
            onBack={() => setSupervisorManagingActivity(null)}
          />
        );
      }
      
      // Configure session guidelines
      if (configuringGuidelines !== null) {
        return (
          <SupervisorSessionGuidelines
            projectId={configuringGuidelines.projectId}
            sessionNumber={configuringGuidelines.sessionId}
            sessionTitle={configuringGuidelines.sessionTitle}
            onBack={() => setConfiguringGuidelines(null)}
          />
        );
      }
      
      // Session management
      if (managingSession !== null) {
        const sessionNames: Record<number, string> = {
          1: 'Project Initiation',
          2: 'Requirements Analysis',
          3: 'Planning Phase',
          4: 'Design Phase',
          5: 'Development Sprint 1',
          6: 'Development Sprint 2',
          7: 'Testing Phase',
          8: 'Integration',
          9: 'Deployment Preparation',
          10: 'Final Review',
          11: 'Project Conclusion'
        };
        
        return (
          <SessionManagement
            projectId={managingSession.projectId}
            sessionId={managingSession.sessionId}
            onBack={handleBackToProject}
            onActivityClick={(activityName) => {
              // Map activity names to types
              const activityTypeMap: Record<string, 'planning' | 'progress' | 'report'> = {
                'Session Planning': 'planning',
                'Session Progress Update': 'progress',
                'Session Report': 'report'
              };
              
              setSupervisorManagingActivity({
                sessionNumber: managingSession.sessionId,
                sessionTitle: sessionNames[managingSession.sessionId] || 'Session',
                activityType: activityTypeMap[activityName] || 'planning'
              });
            }}
            onConfigureGuidelines={() => {
              setConfiguringGuidelines({
                projectId: managingSession.projectId,
                sessionId: managingSession.sessionId,
                sessionTitle: sessionNames[managingSession.sessionId] || 'Session'
              });
            }}
          />
        );
      }
      
      // Project detail
      if (selectedProject !== null) {
        return (
          <ProjectDetailPage 
            projectId={selectedProject}
            onBack={handleBackToSupervisorDashboard}
            onManageSession={(sessionId) => handleManageSession(selectedProject, sessionId)}
          />
        );
      }
      
      // Supervisor dashboard
      return <SupervisorDashboard 
        onLogout={handleLogout} 
        onProjectClick={handleProjectClick} 
        onViewAllStudents={handleViewAllStudents}
        onCreateProject={() => setSupervisorView('create-project')}
        onBulkUpload={() => setSupervisorView('bulk-upload')}
        onModifyProjects={() => setSupervisorView('modify-projects')}
        onEditProject={(projectId) => {
          setEditingProjectId(projectId);
          setSupervisorView('edit-project');
        }}
        onConfigureDefaultSessions={() => setSupervisorView('default-sessions')}
      />; 
    }
    
    // Admin view
    if (userRole === 'admin') {
      switch (adminView) {
        case 'dashboard':
          return <AdminDashboard onNavigate={setAdminView} onLogout={handleLogout} />;
        case 'projects':
          return <AdminProjectUpload onBack={() => setAdminView('dashboard')} />;
        case 'users':
          return <AdminUserManagement onBack={() => setAdminView('dashboard')} />;
        case 'llm-config':
          return <AdminLLMConfig onBack={() => setAdminView('dashboard')} />;
        case 'llm-monitor':
          return <AdminLLMMonitoring onBack={() => setAdminView('dashboard')} />;
        case 'prompts':
          return <AdminPromptEditor onBack={() => setAdminView('dashboard')} />;
        case 'calendar':
          return <AdminAcademicCalendar onBack={() => setAdminView('dashboard')} />;
        default:
          return <AdminDashboard onNavigate={setAdminView} onLogout={handleLogout} />;
      }
    }
    
    // Student view
    return <Dashboard onSessionClick={handleSessionClick} onViewHistory={handleViewHistory} onLogout={handleLogout} />;
  }

  if (showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <GraduationCap className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Final Year Project Management</h1>
          <p className="text-gray-600">Victoria University</p>
        </div>

        {/* Login Form */}
        <LoginForm onLogin={handleLogin} />
      </div>
    </div>
  );
}