# Supervisor Flow Documentation

## Supervisor Page Map

All supervisor-accessible components live in `/components/`:

### Core Views
1. **SupervisorDashboard.tsx** - Main supervisor dashboard with project list
2. **ProjectDetailPage.tsx** - Individual project overview with sessions
3. **SessionManagement.tsx** - Manage activities within a session
4. **ActivityReview.tsx** - Review student submissions for an activity
5. **AllStudentsView.tsx** - View all students across all projects
6. **StudentFullHistoryPage.tsx** - Complete history for one student

### Project Management Views
7. **SupervisorProjectCreation.tsx** - Create or edit a single project
8. **SupervisorProjectBulkUpload.tsx** - Upload multiple projects via Excel
9. **SupervisorProjectList.tsx** - Browse and modify existing projects

## Navigation State Machine

### Primary Supervisor States (in src/App.tsx)

| State Variable | Type | Initial Value | Line | Purpose |
|---------------|------|---------------|------|---------|
| `isLoggedIn` | boolean | false | 29 | Controls login status |
| `userRole` | 'student' \| 'supervisor' \| 'admin' | 'student' | 30 | Determines role |
| `selectedProject` | number \| null | null | 35 | Currently selected project ID |
| `managingSession` | object \| null | null | 36 | Current session being managed |
| `reviewingActivity` | object \| null | null | 37 | Current activity being reviewed |
| `viewingAllStudents` | boolean | false | 38 | All students view toggle |
| `selectedStudentHistory` | string \| null | null | 39 | Student ID for history view |
| `supervisorView` | string | 'dashboard' | 41 | Project management view type |
| `editingProjectId` | number \| null | null | 42 | Project being edited |
| `editingProjectData` | any \| null | null | 43 | Full project data for editing |

**managingSession object structure:**
```typescript
{
  projectId: number;
  sessionId: number;
}
```

**reviewingActivity object structure:**
```typescript
{
  projectId: number;
  sessionId: number;
  activityName: string;
}
```

**supervisorView possible values:**
```typescript
'dashboard' | 'create-project' | 'bulk-upload' | 'modify-projects' | 'edit-project'
```

### State Flow Diagram

```
[SupervisorDashboard]
    ↓ (click project)
    selectedProject = projectId
    ↓
[ProjectDetailPage]
    ↓ (click manage session)
    managingSession = { projectId, sessionId }
    ↓
[SessionManagement]
    ↓ (click activity)
    reviewingActivity = { projectId, sessionId, activityName }
    ↓
[ActivityReview]

OR from SupervisorDashboard:
    ↓ (view all students)
    viewingAllStudents = true
    ↓
[AllStudentsView]
    ↓ (click student)
    selectedStudentHistory = studentId
    ↓
[StudentFullHistoryPage]

OR from SupervisorDashboard:
    ↓ (create project)
    supervisorView = 'create-project'
    ↓
[SupervisorProjectCreation]

OR from SupervisorDashboard:
    ↓ (modify projects)
    supervisorView = 'modify-projects'
    ↓
[SupervisorProjectList]
    ↓ (edit project)
    supervisorView = 'edit-project'
    editingProjectData = project
    ↓
[SupervisorProjectCreation] (edit mode)
```

## Page 1: SupervisorDashboard

### File Location
`src/components/SupervisorDashboard.tsx`

### Render Condition (App.tsx Lines 310-322)
```typescript
// Supervisor dashboard (default supervisor view)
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
/>;
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `supervisorView === 'dashboard'`
- `selectedProject === null`
- `viewingAllStudents === false`

### Data Displayed

#### 1. Supervisor Information

**Source:** `src/constants/demoUsers.ts`

**Constant:** `SUPERVISOR_USER` (Lines 45-52)
```typescript
export const SUPERVISOR_USER = {
  id: 'e9412301',
  name: 'Dr. Jane Smith',
  email: 'jane.smith@vu.edu.au',
  department: 'Computer Science',
  projectCount: 8,
  studentCount: 24
};
```

**Usage in SupervisorDashboard.tsx:**
- Displays supervisor name in header
- Shows department affiliation
- Not directly imported, but pattern indicates this structure

#### 2. Projects List

**Source:** Local constant in `src/components/SupervisorDashboard.tsx` (Lines 50-111)

```typescript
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
  // ... 10 total projects
];
```

**Data Type:** Hard-coded array of project objects

**Properties:**
- `id`: Project ID (1-10)
- `title`: Project name (string)
- `students`: Array of student names (string[])
- `studentCount`: Number of students (number)

#### 3. Academic Block Filtering

**Source:** `src/constants/academicCalendar.ts`

**Functions used:**
- `getCurrentBlock()` - Gets current academic block
- `getAvailableYears()` - Returns available years
- `getSemestersForYear(year)` - Returns semesters for a year
- `getBlocksBySemester(year, semester)` - Returns blocks for semester
- `formatBlockDateRange(block)` - Formats date range
- `getBlockStatus(block)` - Returns 'current' | 'upcoming' | 'past'

**State Management (Lines 17-30):**
```typescript
const [selectedBlock, setSelectedBlock] = useState<AcademicBlock | null>(null);
const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
const [selectedSemester, setSelectedSemester] = useState<string>('');
const [showBlockDropdown, setShowBlockDropdown] = useState(false);

// Initialize with current block
useEffect(() => {
  const currentBlock = getCurrentBlock();
  if (currentBlock) {
    setSelectedBlock(currentBlock);
    setSelectedYear(currentBlock.year);
    setSelectedSemester(currentBlock.semester);
  }
}, []);
```

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Project Card | `onClick={() => onProjectClick(project.id)}` | `handleProjectClick` (App.tsx Line 126) | `selectedProject = projectId` | ProjectDetailPage |
| View All Students | `onViewAllStudents()` | `handleViewAllStudents` (App.tsx Line 151) | `viewingAllStudents = true` | AllStudentsView |
| Create Project | `onCreateProject()` | Sets `supervisorView` | `supervisorView = 'create-project'` | SupervisorProjectCreation |
| Upload Projects | `onBulkUpload()` | Sets `supervisorView` | `supervisorView = 'bulk-upload'` | SupervisorProjectBulkUpload |
| Modify Projects | `onModifyProjects()` | Sets `supervisorView` | `supervisorView = 'modify-projects'` | SupervisorProjectList |
| Log Out | `onLogout()` | `handleLogout` (App.tsx Line 54) | Resets all state | LandingPage |

**Project Click Flow:**

1. **User Action:** Clicks on a project card
2. **Handler in App.tsx (Lines 126-128):**
   ```typescript
   const handleProjectClick = (projectId: number) => {
     setSelectedProject(projectId);
   };
   ```
3. **State Change:** `selectedProject` becomes the project ID
4. **Next Render (App.tsx Lines 299-307):**
   ```typescript
   if (selectedProject !== null) {
     return (
       <ProjectDetailPage 
         projectId={selectedProject}
         onBack={handleBackToSupervisorDashboard}
         onManageSession={(sessionId) => handleManageSession(selectedProject, sessionId)}
       />
     );
   }
   ```

## Page 2: ProjectDetailPage

### File Location
`src/components/ProjectDetailPage.tsx`

### Render Condition (App.tsx Lines 299-307)
```typescript
if (selectedProject !== null) {
  return (
    <ProjectDetailPage 
      projectId={selectedProject}
      onBack={handleBackToSupervisorDashboard}
      onManageSession={(sessionId) => handleManageSession(selectedProject, sessionId)}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `selectedProject !== null`
- `managingSession === null`

### Data Displayed

**Source:** Local constant in `src/components/ProjectDetailPage.tsx` (Lines 20-XXX)

```typescript
const projectData: Record<number, {
  title: string;
  description: string;
  students: Student[];
  sessions: Session[];
}> = {
  1: {
    title: 'AI-Based Energy Optimisation',
    description: 'This project focuses on designing and implementing...',
    students: [
      { name: 'Ali Rezaei', studentId: 'S123456' },
      { name: 'Sara Nguyen', studentId: 'S123457' },
      { name: 'John Lee', studentId: 'S123458' }
    ],
    sessions: [
      { id: 1, name: 'Project Initiation', status: 'Completed' },
      { id: 2, name: 'Requirements Analysis', status: 'In Progress' },
      // ... 11 sessions total
    ]
  },
  // ... projects 2-10
};
```

**Data Type:** Hard-coded object mapping project IDs to data

**Student Interface:**
```typescript
interface Student {
  name: string;
  studentId: string;
}
```

**Session Interface:**
```typescript
interface Session {
  id: number;
  name: string;
  status: 'Completed' | 'In Progress' | 'Not Started' | 'Pending Review';
}
```

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToSupervisorDashboard` (App.tsx Line 130) | `selectedProject = null`, clears related states | SupervisorDashboard |
| Manage Session | `onManageSession(session.id)` | `handleManageSession` (App.tsx Line 138) | `managingSession = { projectId, sessionId }` | SessionManagement |

**Manage Session Flow:**

1. **User Action:** Clicks "Manage" button on a session
2. **Handler in App.tsx (Lines 138-140):**
   ```typescript
   const handleManageSession = (projectId: number, sessionId: number) => {
     setManagingSession({ projectId, sessionId });
   };
   ```
3. **State Change:**
   ```typescript
   managingSession = {
     projectId: 1,      // example
     sessionId: 2       // example
   }
   ```
4. **Next Render (App.tsx Lines 287-296):**
   ```typescript
   if (managingSession !== null) {
     return (
       <SessionManagement
         projectId={managingSession.projectId}
         sessionId={managingSession.sessionId}
         onBack={handleBackToProject}
         onActivityClick={(activityName) => handleActivityClick(managingSession.projectId, managingSession.sessionId, activityName)}
       />
     );
   }
   ```

## Page 3: SessionManagement

### File Location
`src/components/SessionManagement.tsx`

### Render Condition (App.tsx Lines 287-296)
```typescript
if (managingSession !== null) {
  return (
    <SessionManagement
      projectId={managingSession.projectId}
      sessionId={managingSession.sessionId}
      onBack={handleBackToProject}
      onActivityClick={(activityName) => handleActivityClick(managingSession.projectId, managingSession.sessionId, activityName)}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `managingSession !== null`
- `reviewingActivity === null`

### Data Displayed

**Source:** Mock data in `src/components/SessionManagement.tsx`

Data includes:
- Session details (name, description, dates)
- List of activities with submission counts
- Student progress per activity
- Activity status indicators

**Data Type:** Hard-coded objects and arrays

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToProject` (App.tsx Line 142) | `managingSession = null`, `reviewingActivity = null` | ProjectDetailPage |
| Activity Card | `onActivityClick(activityName)` | `handleActivityClick` (App.tsx Line 73) | `reviewingActivity = { projectId, sessionId, activityName }` | ActivityReview |

**Activity Click Flow:**

1. **User Action:** Clicks on an activity card (e.g., "Session Planning")
2. **Handler in App.tsx (Lines 73-75):**
   ```typescript
   const handleActivityClick = (projectId: number, sessionId: number, activityName: string) => {
     setReviewingActivity({ projectId, sessionId, activityName });
   };
   ```
3. **State Change:**
   ```typescript
   reviewingActivity = {
     projectId: 1,
     sessionId: 2,
     activityName: 'Session Planning'
   }
   ```
4. **Next Render (App.tsx Lines 275-284):**
   ```typescript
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
   ```

## Page 4: ActivityReview

### File Location
`src/components/ActivityReview.tsx`

### Render Condition (App.tsx Lines 275-284)
```typescript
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
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `reviewingActivity !== null`

### Data Displayed

**Source:** Mock data in `src/components/ActivityReview.tsx`

Shows:
- All student submissions for the activity
- Submission text and files
- AI-generated feedback for each student
- Revision history
- Submission timestamps

**Data Type:** Hard-coded submission objects per student

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToSessionManagement` (App.tsx Line 147) | `reviewingActivity = null` | SessionManagement |
| Download files | Mock function | Console log | None | - |
| View revision history | UI toggle | Local state | None | - |

**Back Handler (App.tsx Lines 147-149):**
```typescript
const handleBackToSessionManagement = () => {
  setReviewingActivity(null);
};
```

## Page 5: AllStudentsView

### File Location
`src/components/AllStudentsView.tsx`

### Render Condition (App.tsx Lines 265-272)
```typescript
if (viewingAllStudents) {
  return (
    <AllStudentsView
      onBack={handleBackToSupervisorDashboard}
      onStudentClick={handleStudentHistoryClick}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `viewingAllStudents === true`
- `selectedStudentHistory === null`

### Data Displayed

**Source:** `src/constants/demoUsers.ts` and local component data

**Constant:** `DEMO_STUDENTS` (Lines 68-96)
```typescript
export const DEMO_STUDENTS = [
  {
    id: 's4400123',
    name: 'Ali Rezaei',
    email: 'ali.rezaei@student.vu.edu.au',
    projectTitle: 'AI-Driven Energy Optimisation System',
    completedActivities: 12,
    totalActivities: 33,
    status: 'On Track' as const
  },
  {
    id: 's4400124',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@student.vu.edu.au',
    projectTitle: 'Blockchain-Based Supply Chain Management',
    completedActivities: 9,
    totalActivities: 33,
    status: 'Needs Attention' as const
  },
  {
    id: 's4400125',
    name: 'Michael Chen',
    email: 'michael.chen@student.vu.edu.au',
    projectTitle: 'IoT Security Framework for Smart Homes',
    completedActivities: 15,
    totalActivities: 33,
    status: 'Ahead' as const
  }
];
```

**Data Type:** Hard-coded array

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToSupervisorDashboard` (App.tsx Line 130) | `viewingAllStudents = false` (and others) | SupervisorDashboard |
| Student Card | `onStudentClick(studentId)` | `handleStudentHistoryClick` (App.tsx Line 155) | `selectedStudentHistory = studentId` | StudentFullHistoryPage |

**Student Click Flow:**

1. **User Action:** Clicks on a student card
2. **Handler in App.tsx (Lines 155-157):**
   ```typescript
   const handleStudentHistoryClick = (studentId: string) => {
     setSelectedStudentHistory(studentId);
   };
   ```
3. **State Change:** `selectedStudentHistory = 's4400123'` (example)
4. **Next Render (App.tsx Lines 254-262):**
   ```typescript
   if (selectedStudentHistory !== null) {
     return (
       <StudentFullHistoryPage
         studentId={selectedStudentHistory}
         onBack={handleBackToAllStudents}
       />
     );
   }
   ```

## Page 6: StudentFullHistoryPage

### File Location
`src/components/StudentFullHistoryPage.tsx`

### Render Condition (App.tsx Lines 254-262)
```typescript
if (selectedStudentHistory !== null) {
  return (
    <StudentFullHistoryPage
      studentId={selectedStudentHistory}
      onBack={handleBackToAllStudents}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `selectedStudentHistory !== null`

### Data Displayed

**Source:** Mock data in component

Shows complete activity history for the student:
- All sessions
- All activities within each session
- Submission history with timestamps
- Feedback received
- Progress charts
- Overall statistics

**Data Type:** Hard-coded comprehensive history object

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToAllStudents` (App.tsx Line 159) | `selectedStudentHistory = null` | AllStudentsView |

**Back Handler (App.tsx Lines 159-161):**
```typescript
const handleBackToAllStudents = () => {
  setSelectedStudentHistory(null);
};
```

## Page 7: SupervisorProjectCreation

### File Location
`src/components/SupervisorProjectCreation.tsx`

### Render Condition (App.tsx Lines 213-219)
```typescript
if (supervisorView === 'create-project') {
  return (
    <SupervisorProjectCreation
      onBack={() => setSupervisorView('dashboard')}
    />
  );
}
```

**Edit Mode Condition (App.tsx Lines 241-252):**
```typescript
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
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `supervisorView === 'create-project'` OR `'edit-project'`

### Props Interface

```typescript
{
  onBack: () => void;
  existingProject?: ProjectData;  // For edit mode
  isEditMode?: boolean;           // Edit vs create
}
```

### Data Displayed

**Source:** Component internal state (form data)

In **create mode:**
- Empty form with academic calendar integration
- Student search functionality
- Team member management

In **edit mode:**
- Pre-filled form with `existingProject` data
- All existing team members loaded
- Same functionality as create mode

### Button/Action Map

| Button/Element | onClick Handler | State Changes | Next View |
|---------------|-----------------|---------------|-----------|
| Back button | `onBack()` | `supervisorView = 'dashboard'` (create) or `'modify-projects'` (edit) | SupervisorDashboard or SupervisorProjectList |
| Create Project | Submit handler | Creates project, returns to dashboard | SupervisorDashboard |
| Update Project | Submit handler | Updates project, returns to list | SupervisorProjectList |

## Page 8: SupervisorProjectBulkUpload

### File Location
`src/components/SupervisorProjectBulkUpload.tsx`

### Render Condition (App.tsx Lines 221-227)
```typescript
if (supervisorView === 'bulk-upload') {
  return (
    <SupervisorProjectBulkUpload
      onBack={() => setSupervisorView('dashboard')}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `supervisorView === 'bulk-upload'`

### Features

- Excel file upload
- Template download
- Preview uploaded data
- Validation before import
- Bulk project creation

### Button/Action Map

| Button/Element | onClick Handler | State Changes | Next View |
|---------------|-----------------|---------------|-----------|
| Back button | `onBack()` | `supervisorView = 'dashboard'` | SupervisorDashboard |
| Upload Projects | Submit handler | Creates multiple projects | SupervisorDashboard |

## Page 9: SupervisorProjectList

### File Location
`src/components/SupervisorProjectList.tsx`

### Render Condition (App.tsx Lines 229-239)
```typescript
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
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'supervisor'`
- `supervisorView === 'modify-projects'`

### Data Displayed

**Source:** Mock data in component (Lines 50-100+)

```typescript
const allProjects: ProjectData[] = [
  {
    id: 1,
    title: 'AI-Based Energy Optimisation System',
    description: 'Develop an intelligent system...',
    year: 2026,
    semester: 'Semester 1',
    blockId: '2026-s1-b1',
    blockName: 'Block 1',
    students: [
      { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@...' },
      // ...
    ]
  },
  // ... more projects
];
```

### Features

- Filter by year, semester, block
- Search by title, student name, student ID
- View all project details
- Edit button for each project
- Academic calendar integration

### Button/Action Map

| Button/Element | onClick Handler | State Changes | Next View |
|---------------|-----------------|---------------|-----------|
| Back button | `onBack()` | `supervisorView = 'dashboard'` | SupervisorDashboard |
| Edit Project | `onEditProject(project)` | `editingProjectData = project`, `supervisorView = 'edit-project'` | SupervisorProjectCreation (edit mode) |

## Data Replacement Checklist

### Page: SupervisorDashboard

**Current Mock Data:**

1. **projects array** (Lines 50-111)
   - Replace with: API call to `/api/supervisor/projects`
   - Filter by: `selectedBlock` state
   - Store in: `useState` in component
   - Expected response:
     ```json
     {
       "projects": [
         {
           "id": 1,
           "title": "AI-Based Energy Optimisation",
           "students": ["Ali Rezaei", "Sara Nguyen", "John Lee"],
           "studentCount": 3,
           "status": "In Progress",
           "completionRate": 36
         }
       ]
     }
     ```

**Implementation:**
```typescript
const [projects, setProjects] = useState([]);

useEffect(() => {
  const fetchProjects = async () => {
    const token = localStorage.getItem('authToken');
    const params = new URLSearchParams({
      year: selectedYear.toString(),
      semester: selectedSemester,
      blockId: selectedBlock?.id || ''
    });
    
    const response = await fetch(`/api/supervisor/projects?${params}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setProjects(data.projects);
  };
  
  if (selectedBlock) {
    fetchProjects();
  }
}, [selectedBlock]);
```

### Page: ProjectDetailPage

**Current Mock Data:**

1. **projectData** (Lines 20-XXX)
   - Replace with: API call to `/api/projects/:projectId`
   - Store in: `useState`
   - Expected response:
     ```json
     {
       "id": 1,
       "title": "AI-Based Energy Optimisation",
       "description": "...",
       "students": [
         {
           "name": "Ali Rezaei",
           "studentId": "S123456",
           "email": "ali.rezaei@..."
         }
       ],
       "sessions": [
         {
           "id": 1,
           "name": "Project Initiation",
           "status": "Completed",
           "submissionCount": 9,
           "pendingReviews": 0
         }
       ]
     }
     ```

**Implementation:**
```typescript
const [project, setProject] = useState(null);

useEffect(() => {
  const fetchProject = async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`/api/projects/${projectId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setProject(data);
  };
  
  fetchProject();
}, [projectId]);
```

### Page: SessionManagement

**Current Mock Data:**

- Session details and activity list
- Replace with: `/api/projects/:projectId/sessions/:sessionId`
- Expected response:
  ```json
  {
    "id": 2,
    "name": "Requirements Analysis",
    "description": "...",
    "activities": [
      {
        "name": "Session Planning",
        "submissionCount": 3,
        "totalStudents": 3,
        "pendingReviews": 0
      }
    ]
  }
  ```

### Page: ActivityReview

**Current Mock Data:**

- Student submissions and feedback
- Replace with: `/api/projects/:projectId/sessions/:sessionId/activities/:activityName/submissions`
- Expected response:
  ```json
  {
    "activityName": "Session Planning",
    "submissions": [
      {
        "studentId": "s4400123",
        "studentName": "Ali Rezaei",
        "submittedAt": "2026-01-05T14:30:00Z",
        "submission": "My plan is to...",
        "files": [
          {
            "name": "plan.pdf",
            "url": "/api/files/abc123",
            "size": "1.2 MB"
          }
        ],
        "feedback": {
          "strengths": [...],
          "improvements": [...],
          "specificFeedback": "...",
          "nextSteps": [...]
        },
        "revisionRound": 1
      }
    ]
  }
  ```

### Page: AllStudentsView

**Current Mock Data:**

1. **DEMO_STUDENTS** from `src/constants/demoUsers.ts`
   - Replace with: `/api/supervisor/students`
   - Expected response:
     ```json
     {
       "students": [
         {
           "id": "s4400123",
           "name": "Ali Rezaei",
           "email": "ali.rezaei@...",
           "projectTitle": "AI-Driven Energy Optimisation System",
           "completedActivities": 12,
           "totalActivities": 33,
           "status": "On Track",
           "lastActivity": "2026-01-05T14:30:00Z"
         }
       ]
     }
     ```

### Page: StudentFullHistoryPage

**Current Mock Data:**

- Complete student history
- Replace with: `/api/students/:studentId/history`
- Expected response:
  ```json
  {
    "student": {
      "id": "s4400123",
      "name": "Ali Rezaei",
      "email": "..."
    },
    "project": {
      "id": 1,
      "title": "AI-Driven Energy Optimisation System"
    },
    "sessions": [
      {
        "id": 1,
        "name": "Introduction & Planning",
        "activities": [
          {
            "title": "Session Planning",
            "submissions": [...]
          }
        ]
      }
    ],
    "statistics": {
      "totalSubmissions": 12,
      "averageFeedbackScore": 8.5,
      "completionRate": 36
    }
  }
  ```

### Page: SupervisorProjectList

**Current Mock Data:**

1. **allProjects array** (component internal)
   - Replace with: `/api/supervisor/projects/all`
   - Include filters: year, semester, block, search query
   - Expected response:
     ```json
     {
       "projects": [
         {
           "id": 1,
           "title": "AI-Based Energy Optimisation System",
           "description": "...",
           "year": 2026,
           "semester": "Semester 1",
           "blockId": "2026-s1-b1",
           "blockName": "Block 1",
           "students": [
             {
               "id": "s4400123",
               "name": "Ali Rezaei",
               "email": "ali.rezaei@..."
             }
           ]
         }
       ]
     }
     ```

### Page: SupervisorProjectCreation

**API Integrations Needed:**

1. **Student Search:**
   - Endpoint: `/api/students/search?q={query}`
   - Method: GET
   - Response: Array of available students

2. **Create Project:**
   - Endpoint: `/api/projects`
   - Method: POST
   - Body:
     ```json
     {
       "title": "Project Title",
       "description": "...",
       "year": 2026,
       "semester": "Semester 1",
       "blockId": "2026-s1-b1",
       "studentIds": ["s4400123", "s4400124"]
     }
     ```

3. **Update Project:**
   - Endpoint: `/api/projects/:id`
   - Method: PUT
   - Body: Same as create

## Summary: Supervisor Navigation Paths

### Path 1: Review Student Work
```
SupervisorDashboard
  → (click project)
ProjectDetailPage
  → (click manage session)
SessionManagement
  → (click activity)
ActivityReview
  → (back chain)
SessionManagement → ProjectDetailPage → SupervisorDashboard
```

### Path 2: View All Students
```
SupervisorDashboard
  → (click "View All Students")
AllStudentsView
  → (click student)
StudentFullHistoryPage
  → (back)
AllStudentsView
  → (back)
SupervisorDashboard
```

### Path 3: Create New Project
```
SupervisorDashboard
  → (click "Create Project")
SupervisorProjectCreation
  → (submit)
SupervisorDashboard
```

### Path 4: Modify Projects
```
SupervisorDashboard
  → (click "Modify Projects")
SupervisorProjectList
  → (click edit on project)
SupervisorProjectCreation (edit mode)
  → (update)
SupervisorProjectList
  → (back)
SupervisorDashboard
```

### Path 5: Bulk Upload
```
SupervisorDashboard
  → (click "Upload Projects")
SupervisorProjectBulkUpload
  → (upload Excel)
SupervisorDashboard
```

All navigation controlled by state in `src/App.tsx`.
