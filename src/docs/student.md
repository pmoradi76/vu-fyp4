# Student Flow Documentation

## Student Page Map

All student-accessible components live in `/components/`:

1. **Dashboard.tsx** - Main student project dashboard
2. **SessionOverview.tsx** - Shows session details and activities
3. **ActivitySubmission.tsx** - Form to submit activity work
4. **FeedbackPage.tsx** - Displays AI-generated feedback
5. **SessionHistory.tsx** - Shows past session submissions and feedback
6. **SessionCard.tsx** - Reusable card component for session list

## Navigation State Machine

### Primary Navigation States (in src/App.tsx)

| State Variable | Type | Initial Value | Purpose |
|---------------|------|---------------|---------|
| `isLoggedIn` | boolean | false | Controls login status |
| `userRole` | 'student' \| 'supervisor' \| 'admin' | 'student' | Determines dashboard type |
| `selectedSession` | number \| null | null | Currently selected session ID |
| `selectedActivity` | object \| null | null | Currently selected activity |
| `feedbackData` | object \| null | null | Stores submission and feedback |
| `viewingHistory` | number \| null | null | Session ID for history view |

**Lines in App.tsx:**
- Line 29: `const [isLoggedIn, setIsLoggedIn] = useState(false);`
- Line 30: `const [userRole, setUserRole] = useState<'student' | 'supervisor' | 'admin'>('student');`
- Line 31: `const [selectedSession, setSelectedSession] = useState<number | null>(null);`
- Line 32: `const [selectedActivity, setSelectedActivity] = useState<{ sessionId: number; activityTitle: string; revisionRound: number } | null>(null);`
- Line 33: `const [feedbackData, setFeedbackData] = useState<{ sessionId: number; activityTitle: string; submission: string; files: File[]; revisionRound: number } | null>(null);`
- Line 34: `const [viewingHistory, setViewingHistory] = useState<number | null>(null);`

### State Flow Diagram

```
[Dashboard]
    ↓ (click session)
    selectedSession = sessionId
    ↓
[SessionOverview]
    ↓ (click activity)
    selectedActivity = { sessionId, activityTitle, revisionRound }
    ↓
[ActivitySubmission]
    ↓ (submit)
    feedbackData = { sessionId, activityTitle, submission, files, revisionRound }
    selectedActivity = null
    ↓
[FeedbackPage]
    ↓ (click revise)
    selectedActivity = { sessionId, activityTitle, revisionRound }
    feedbackData = null
    ↓ (back loop)
[ActivitySubmission] (revision round incremented)

OR from Dashboard:
    ↓ (view history)
    viewingHistory = sessionId
    ↓
[SessionHistory]
```

## Page 1: Dashboard (Main Student View)

### File Location
`src/components/Dashboard.tsx`

### Render Condition (App.tsx Line 347)
```typescript
if (isLoggedIn) {
  // ... supervisor/admin checks first
  // Default student view:
  return <Dashboard 
    onSessionClick={handleSessionClick} 
    onViewHistory={handleViewHistory} 
    onLogout={handleLogout} 
  />;
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'student'` (or not supervisor/admin)
- `selectedSession === null`
- `feedbackData === null`
- `selectedActivity === null`

### Data Displayed

#### 1. Project Information

**Source:** `src/constants/demoUsers.ts`

**Constant:** `PROJECT_INFO` (Lines 55-65)
```typescript
export const PROJECT_INFO = {
  id: 1,
  title: 'AI-Driven Energy Optimisation System',
  description: 'Development of a machine learning system...',
  studentId: STUDENT_USER.id,
  studentName: STUDENT_USER.name,
  supervisorId: SUPERVISOR_USER.id,
  supervisorName: SUPERVISOR_USER.name,
  totalSessions: 11,
  status: 'In Progress' as const
};
```

**Usage in Dashboard.tsx:**
- Line 3: `import { STUDENT_USER, PROJECT_INFO } from '../constants/demoUsers';`
- Line 55: `<h2 className="text-gray-900 mb-2">{PROJECT_INFO.title}</h2>`
- Line 57: `{PROJECT_INFO.description}`
- Line 70: `<p className="text-gray-900">{STUDENT_USER.name}</p>`
- Line 79: `<p className="text-gray-900">{PROJECT_INFO.supervisorName}</p>`

#### 2. Student Information

**Source:** `src/constants/demoUsers.ts`

**Constant:** `STUDENT_USER` (Lines 34-42)
```typescript
export const STUDENT_USER = {
  id: 's4400123',
  name: 'Ali Rezaei',
  email: 'ali.rezaei@student.vu.edu.au',
  projectId: 1,
  projectTitle: 'AI-Driven Energy Optimisation System',
  supervisorId: 'e9412301',
  supervisorName: 'Dr. Jane Smith'
};
```

**Usage in Dashboard.tsx:**
- Line 88: `<p className="text-gray-900">{STUDENT_USER.id}</p>`

#### 3. Sessions List

**Source:** Local constant in `src/components/Dashboard.tsx` (Lines 5-17)

```typescript
const sessions = [
  { id: 1, title: 'Introduction & Planning', status: 'Feedback Complete' as const },
  { id: 2, title: 'Requirements Analysis', status: 'Feedback Complete' as const },
  { id: 3, title: 'Assessment 1', status: 'Feedback Received' as const },
  { id: 4, title: 'Design Phase', status: 'Feedback Complete' as const },
  { id: 5, title: 'Implementation', status: 'Draft Submitted' as const },
  { id: 6, title: 'Testing', status: 'Not Started' as const },
  // ... 11 total sessions
];
```

**Rendered using SessionCard component:**
- Dashboard.tsx Line: Mapped over `sessions` array
- Each session rendered as `<SessionCard />` component

**SessionCard Component:** `src/components/SessionCard.tsx`

### Button/Action Map

| Button/Element | Location | onClick Handler | State Changes | Next Component |
|---------------|----------|-----------------|---------------|----------------|
| Session Card (entire card) | Dashboard.tsx | `onSessionClick(session.id)` | `selectedSession = sessionId` | SessionOverview |
| "View History" link | SessionCard.tsx | `onViewHistory(session.id)` | `viewingHistory = sessionId` | SessionHistory |
| "Log Out" button | Header | `onLogout()` | Resets all state, `showLanding = true` | LandingPage |

**Session Click Flow:**

1. **User Action:** Clicks on a session card
2. **Component:** Dashboard.tsx renders SessionCard
3. **Props passed to SessionCard:** 
   ```typescript
   <SessionCard 
     session={session}
     onSessionClick={onSessionClick}  // from Dashboard props
     onViewHistory={onViewHistory}    // from Dashboard props
   />
   ```
4. **SessionCard onClick:** Calls `onSessionClick(session.id)`
5. **Handler in App.tsx (Lines 69-71):**
   ```typescript
   const handleSessionClick = (sessionId: number) => {
     setSelectedSession(sessionId);
   };
   ```
6. **State Change:** `selectedSession` becomes the session ID (1-11)
7. **Next Render (App.tsx Lines 199-207):**
   ```typescript
   if (isLoggedIn && selectedSession !== null && selectedActivity === null && feedbackData === null) {
     return <SessionOverview 
       sessionId={selectedSession} 
       onBack={handleBackToDashboard}
       onActivityClick={handleStudentActivityClick}
     />;
   }
   ```

## Page 2: SessionOverview

### File Location
`src/components/SessionOverview.tsx`

### Render Condition (App.tsx Lines 199-207)
```typescript
if (isLoggedIn && selectedSession !== null && selectedActivity === null && feedbackData === null) {
  return <SessionOverview 
    sessionId={selectedSession} 
    onBack={handleBackToDashboard}
    onActivityClick={handleStudentActivityClick}
  />;
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `selectedSession !== null` (has a session ID)
- `selectedActivity === null` (no activity selected)
- `feedbackData === null` (no feedback to display)

### Data Displayed

#### 1. Session Details

**Source:** Local constant in `src/components/SessionOverview.tsx` (Lines 16-95)

```typescript
const sessionData: Record<number, { title: string; guidelines: string; files?: SupervisorFile[] }> = {
  1: {
    title: 'Introduction & Planning',
    guidelines: 'In this session, students are expected to understand the project scope...',
    files: [
      { name: 'Project_Specification_2025.pdf', type: 'PDF Document', size: '2.4 MB' },
      { name: 'Timeline_Template.xlsx', type: 'Excel Spreadsheet', size: '156 KB' },
    ]
  },
  // ... sessions 2-11
};
```

**Data Type:** Hard-coded object mapping session IDs to data

**Access Pattern:**
```typescript
const session = sessionData[sessionId];
// Returns: { title, guidelines, files? }
```

#### 2. Activities List

**Source:** Local constant in `src/components/SessionOverview.tsx` (Lines 97-112)

```typescript
const activities = [
  {
    id: 1,
    title: 'Session Planning',
    description: 'Plan your approach and contribution for this session.',
    icon: 'calendar'
  },
  {
    id: 2,
    title: 'Session Progress Update',
    description: 'Document your progress and any challenges faced.',
    icon: 'progress'
  },
  {
    id: 3,
    title: 'Session Report',
    description: 'Reflect on outcomes and lessons learned.',
    icon: 'document'
  }
];
```

**Data Type:** Static array of 3 activities (same for all sessions)

**Rendered as:** ActivityCard components

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToDashboard` (App.tsx Line 101) | `selectedSession = null`, `feedbackData = null` | Dashboard |
| Activity Card | `onActivityClick(sessionId, activity.title)` | `handleStudentActivityClick` (App.tsx Line 77) | `selectedActivity = { sessionId, activityTitle, revisionRound: 0 }` | ActivitySubmission |
| Download file | N/A (mock) | Console log only | None | - |

**Activity Click Flow:**

1. **User Action:** Clicks an activity card (e.g., "Session Planning")
2. **Component:** SessionOverview.tsx renders ActivityCard
3. **ActivityCard Component:** `src/components/ActivityCard.tsx`
4. **onClick in ActivityCard:** Calls parent's `onActivityClick`
5. **Handler in App.tsx (Lines 77-79):**
   ```typescript
   const handleStudentActivityClick = (sessionId: number, activityTitle: string) => {
     setSelectedActivity({ sessionId, activityTitle, revisionRound: 0 });
   };
   ```
6. **State Change:**
   ```typescript
   selectedActivity = {
     sessionId: 5,  // example
     activityTitle: 'Session Planning',
     revisionRound: 0
   }
   ```
7. **Next Render (App.tsx Lines 187-197):**
   ```typescript
   if (isLoggedIn && selectedActivity) {
     return <ActivitySubmission 
       sessionId={selectedActivity.sessionId}
       activityTitle={selectedActivity.activityTitle}
       revisionRound={selectedActivity.revisionRound}
       onBack={handleBackToSession}
       onSubmit={handleSubmission}
     />;
   }
   ```

## Page 3: ActivitySubmission

### File Location
`src/components/ActivitySubmission.tsx`

### Render Condition (App.tsx Lines 187-197)
```typescript
if (isLoggedIn && selectedActivity) {
  return <ActivitySubmission 
    sessionId={selectedActivity.sessionId}
    activityTitle={selectedActivity.activityTitle}
    revisionRound={selectedActivity.revisionRound}
    onBack={handleBackToSession}
    onSubmit={handleSubmission}
  />;
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `selectedActivity !== null` (has activity details)

### Props Received

```typescript
{
  sessionId: number;           // from selectedActivity.sessionId
  activityTitle: string;       // from selectedActivity.activityTitle
  revisionRound: number;       // from selectedActivity.revisionRound (0 for initial, 1+ for revisions)
  onBack: () => void;
  onSubmit: (sessionId, activityTitle, submission, files) => void;
}
```

### Internal State (Lines 13-17)

```typescript
const [workDescription, setWorkDescription] = useState('');
const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
const [isDragging, setIsDragging] = useState(false);
const [showDraftSaved, setShowDraftSaved] = useState(false);
const [isSubmitted, setIsSubmitted] = useState(false);
```

### Data Displayed

#### 1. Activity-Specific Content

**Source:** Function `getActivityContent()` (Lines 22-52)

Returns different prompts based on `activityTitle`:

```typescript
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
    // ...
  };
} else if (activityTitle === 'Session Report') {
  return {
    subtitle: 'Reflection and Outcomes',
    // ...
  };
}
```

**Data Type:** Derived from props (conditional logic)

#### 2. Revision Indicator

**Source:** Computed from `revisionRound` prop

```typescript
const isRevision = revisionRound > 0;
```

Displays revision banner if `isRevision === true`

### Button/Action Map

| Button/Element | onClick Handler | State/Function Called | State Changes | Next Component |
|---------------|-----------------|----------------------|---------------|----------------|
| Back button | `onBack()` | `handleBackToSession` (App.tsx Line 106) | `selectedActivity = null`, `feedbackData = null` | SessionOverview |
| Save Draft | `handleSaveDraft()` | Local function (Line 88) | `showDraftSaved = true` (temp) | - |
| Submit | `handleSubmit()` | Local then `onSubmit()` (Line 94) | `isSubmitted = true` | FeedbackPage (after delay) |
| File upload | `handleFileInput()` | Local function (Line 77) | Updates `uploadedFiles` array | - |
| Remove file | `removeFile(index)` | Local function (Line 84) | Removes file from `uploadedFiles` | - |

**Submission Flow:**

1. **User Action:** Clicks "Submit for Review" button
2. **Local Handler (Lines 94-101):**
   ```typescript
   const handleSubmit = () => {
     console.log('Submitting for review...', { workDescription, uploadedFiles });
     setIsSubmitted(true);
     // Simulate AI processing delay
     setTimeout(() => {
       onSubmit(sessionId, activityTitle, workDescription, uploadedFiles);
     }, 1500);
   };
   ```
3. **Shows loading state for 1.5 seconds**
4. **Parent Handler (App.tsx Lines 81-88):**
   ```typescript
   const handleSubmission = (sessionId: number, activityTitle: string, submission: string, files: File[]) => {
     const currentRound = selectedActivity && selectedActivity.revisionRound > 0 
       ? selectedActivity.revisionRound + 1 
       : (feedbackData ? feedbackData.revisionRound + 1 : 1);
     setFeedbackData({ sessionId, activityTitle, submission, files, revisionRound: currentRound });
     setSelectedActivity(null);
   };
   ```
5. **State Changes:**
   - `feedbackData` = submission data + calculated revision round
   - `selectedActivity` = null
6. **Next Render (App.tsx Lines 173-185):**
   ```typescript
   if (isLoggedIn && feedbackData) {
     return <FeedbackPage
       sessionId={feedbackData.sessionId}
       activityTitle={feedbackData.activityTitle}
       submission={feedbackData.submission}
       files={feedbackData.files}
       revisionRound={feedbackData.revisionRound}
       onRevise={handleRevise}
       onBack={handleBackToSession}
     />;
   }
   ```

## Page 4: FeedbackPage

### File Location
`src/components/FeedbackPage.tsx`

### Render Condition (App.tsx Lines 173-185)
```typescript
if (isLoggedIn && feedbackData) {
  return <FeedbackPage
    sessionId={feedbackData.sessionId}
    activityTitle={feedbackData.activityTitle}
    submission={feedbackData.submission}
    files={feedbackData.files}
    revisionRound={feedbackData.revisionRound}
    onRevise={handleRevise}
    onBack={handleBackToSession}
  />;
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `feedbackData !== null` (has submission and feedback data)

### Props Received

```typescript
{
  sessionId: number;
  activityTitle: string;
  submission: string;        // Student's submitted text
  files: File[];             // Uploaded files
  revisionRound: number;     // Current revision number
  onRevise: () => void;
  onBack: () => void;
}
```

### Data Displayed

#### 1. Student Submission

**Source:** Props from `feedbackData` state

Displays:
- Submission text (from `submission` prop)
- Uploaded files (from `files` prop)
- Revision round indicator (from `revisionRound` prop)

#### 2. AI-Generated Feedback

**Source:** Mock function in `src/components/FeedbackPage.tsx`

**Function:** `generateMockFeedback()` (defined locally in component)

Returns structured feedback object:
```typescript
{
  strengths: string[];
  improvements: string[];
  specificFeedback: string;
  nextSteps: string[];
}
```

**Data Type:** Hard-coded mock responses based on `activityTitle` and `revisionRound`

**Note:** In production, this would be replaced with actual LLM API call

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back to Session | `onBack()` | `handleBackToSession` (App.tsx Line 106) | `selectedActivity = null`, `feedbackData = null` | SessionOverview |
| Revise Submission | `onRevise()` | `handleRevise` (App.tsx Line 90) | `selectedActivity` = restored with incremented round, `feedbackData = null` | ActivitySubmission |
| Continue to Dashboard | (custom) | `onBack()` | Same as "Back to Session" | SessionOverview |

**Revise Flow:**

1. **User Action:** Clicks "Revise Submission" button
2. **Parent Handler (App.tsx Lines 90-99):**
   ```typescript
   const handleRevise = () => {
     if (feedbackData) {
       setSelectedActivity({ 
         sessionId: feedbackData.sessionId, 
         activityTitle: feedbackData.activityTitle,
         revisionRound: feedbackData.revisionRound  // Carries over the round
       });
       setFeedbackData(null);
     }
   };
   ```
3. **State Changes:**
   - `selectedActivity` = recreated with current `revisionRound`
   - `feedbackData` = null
4. **Next Component:** ActivitySubmission (with `revisionRound` > 0)

**Revision Cycle:**
```
Initial: revisionRound = 0
  ↓ (submit)
Feedback: revisionRound = 1
  ↓ (revise)
ActivitySubmission: revisionRound = 1
  ↓ (submit)
handleSubmission: currentRound = 2
  ↓
Feedback: revisionRound = 2
  ↓ (and so on...)
```

## Page 5: SessionHistory

### File Location
`src/components/SessionHistory.tsx`

### Render Condition (App.tsx Lines 164-171)
```typescript
if (isLoggedIn && userRole === 'student' && viewingHistory !== null) {
  return (
    <SessionHistory
      sessionId={viewingHistory}
      onBack={handleBackFromHistory}
    />
  );
}
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'student'`
- `viewingHistory !== null` (has session ID to view)

### Data Displayed

**Source:** Local mock data in `src/components/SessionHistory.tsx`

Mock data structure includes:
- Past activity submissions
- AI feedback received
- Submission timestamps
- Revision history
- Files uploaded

**Data Type:** Hard-coded array of submission objects

### Button/Action Map

| Button/Element | onClick Handler | Function Called | State Changes | Next Component |
|---------------|-----------------|-----------------|---------------|----------------|
| Back button | `onBack()` | `handleBackFromHistory` (App.tsx Line 122) | `viewingHistory = null` | Dashboard |

**Handler (App.tsx Lines 122-124):**
```typescript
const handleBackFromHistory = () => {
  setViewingHistory(null);
};
```

## Data Replacement Checklist

### Page: Dashboard

**Current Mock Data:**

1. **PROJECT_INFO** (`src/constants/demoUsers.ts` Lines 55-65)
   - Replace with: API call to `/api/student/project`
   - Store in: Component state or global context
   - Expected response:
     ```json
     {
       "id": 1,
       "title": "AI-Driven Energy Optimisation System",
       "description": "...",
       "supervisorId": "e9412301",
       "supervisorName": "Dr. Jane Smith",
       "totalSessions": 11,
       "status": "In Progress"
     }
     ```

2. **STUDENT_USER** (`src/constants/demoUsers.ts` Lines 34-42)
   - Replace with: JWT token decoded data or `/api/auth/me`
   - Store in: App-level context or localStorage
   - Expected response:
     ```json
     {
       "id": "s4400123",
       "name": "Ali Rezaei",
       "email": "ali.rezaei@student.vu.edu.au"
     }
     ```

3. **sessions array** (`src/components/Dashboard.tsx` Lines 5-17)
   - Replace with: API call to `/api/student/sessions`
   - Store in: `useState` in Dashboard component
   - Expected response:
     ```json
     {
       "sessions": [
         {
           "id": 1,
           "title": "Introduction & Planning",
           "status": "Feedback Complete"
         },
         ...
       ]
     }
     ```

**Implementation Example:**
```typescript
// In Dashboard.tsx
const [sessions, setSessions] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/student/sessions', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setSessions(data.sessions);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    } finally {
      setLoading(false);
    }
  };
  
  fetchSessions();
}, []);
```

### Page: SessionOverview

**Current Mock Data:**

1. **sessionData** (`src/components/SessionOverview.tsx` Lines 16-95)
   - Replace with: API call to `/api/sessions/:sessionId`
   - Store in: `useState` in SessionOverview component
   - Expected response:
     ```json
     {
       "id": 1,
       "title": "Introduction & Planning",
       "guidelines": "In this session, students are expected to...",
       "files": [
         {
           "name": "Project_Specification_2025.pdf",
           "type": "PDF Document",
           "size": "2.4 MB",
           "url": "/api/files/download/abc123"
         }
       ]
     }
     ```

2. **activities array** (Lines 97-112)
   - Replace with: API call to `/api/sessions/:sessionId/activities`
   - Or: Keep static if activities are always the same 3 types
   - Expected response:
     ```json
     {
       "activities": [
         {
           "id": 1,
           "title": "Session Planning",
           "description": "Plan your approach...",
           "status": "completed" | "pending" | "not_started"
         }
       ]
     }
     ```

**Implementation Example:**
```typescript
// In SessionOverview.tsx
const [sessionData, setSessionData] = useState(null);

useEffect(() => {
  const fetchSession = async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`/api/sessions/${sessionId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setSessionData(data);
  };
  
  fetchSession();
}, [sessionId]);
```

### Page: ActivitySubmission

**Current Mock Data:**

- No external data dependencies (pure form component)
- **Action needed:** Replace `onSubmit` handler to call API

**Implementation:**

```typescript
// Modify handleSubmit in ActivitySubmission.tsx
const handleSubmit = async () => {
  setIsSubmitted(true);
  
  try {
    const formData = new FormData();
    formData.append('sessionId', sessionId.toString());
    formData.append('activityTitle', activityTitle);
    formData.append('submission', workDescription);
    formData.append('revisionRound', revisionRound.toString());
    
    uploadedFiles.forEach(file => {
      formData.append('files', file);
    });
    
    const token = localStorage.getItem('authToken');
    const response = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    
    const data = await response.json();
    
    // Call parent handler with response data
    onSubmit(sessionId, activityTitle, workDescription, uploadedFiles);
  } catch (error) {
    console.error('Submission failed:', error);
    setIsSubmitted(false);
  }
};
```

### Page: FeedbackPage

**Current Mock Data:**

1. **generateMockFeedback()** function
   - Replace with: API call to `/api/feedback/:submissionId`
   - Store in: `useState` in FeedbackPage component
   - Expected response:
     ```json
     {
       "strengths": [
         "Clear objectives outlined",
         "Good structure"
       ],
       "improvements": [
         "Add more specific timelines",
         "Consider edge cases"
       ],
       "specificFeedback": "Your plan demonstrates...",
       "nextSteps": [
         "Refine timeline",
         "Add risk analysis"
       ]
     }
     ```

**Implementation:**
```typescript
// In FeedbackPage.tsx
const [feedback, setFeedback] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchFeedback = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`/api/submissions/${sessionId}/${activityTitle}/feedback`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error('Failed to fetch feedback:', error);
    } finally {
      setLoading(false);
    }
  };
  
  fetchFeedback();
}, [sessionId, activityTitle]);
```

### Page: SessionHistory

**Current Mock Data:**

1. **History data** (local array)
   - Replace with: API call to `/api/sessions/:sessionId/history`
   - Store in: `useState` in SessionHistory component
   - Expected response:
     ```json
     {
       "history": [
         {
           "activityTitle": "Session Planning",
           "submittedAt": "2026-01-05T14:30:00Z",
           "submission": "My plan is to...",
           "feedback": {
             "strengths": [...],
             "improvements": [...]
           },
           "revisionRound": 1,
           "files": [...]
         }
       ]
     }
     ```

**Implementation:**
```typescript
// In SessionHistory.tsx
const [history, setHistory] = useState([]);

useEffect(() => {
  const fetchHistory = async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`/api/sessions/${sessionId}/history`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setHistory(data.history);
  };
  
  fetchHistory();
}, [sessionId]);
```

## Summary: Student Navigation Paths

### Path 1: Submit New Activity
```
Dashboard
  → (click session card)
SessionOverview
  → (click activity)
ActivitySubmission
  → (submit)
FeedbackPage
  → (back)
SessionOverview
```

### Path 2: Revise Activity
```
FeedbackPage
  → (click revise)
ActivitySubmission (with revisionRound > 0)
  → (submit)
FeedbackPage (with incremented round)
```

### Path 3: View History
```
Dashboard
  → (click "View History" on session card)
SessionHistory
  → (back)
Dashboard
```

### Path 4: Return to Dashboard
```
Any Page
  → (click back button chain)
SessionOverview
  → (click back)
Dashboard
```

All navigation is controlled by state changes in `src/App.tsx`, not URL routing.
