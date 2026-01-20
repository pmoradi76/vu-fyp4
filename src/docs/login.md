# Login and Authentication Flow

## Entry Point Overview

### Application Entry Chain
```
index.html → src/main.tsx → src/App.tsx
```

**File: `index.html`**
- Loads the root HTML structure
- Contains a `<div id="root"></div>` element

**File: `src/main.tsx`**
- Entry point of the React application
- Renders the `<App />` component into the root div
- Sets up React strict mode

**File: `src/App.tsx`**
- Main application controller using state-driven navigation
- Contains all routing logic and state management
- Does NOT use react-router; uses conditional rendering based on state

## Navigation Architecture

The application uses a **state-driven navigation system** controlled by state variables in `src/App.tsx`:

### Primary Navigation States (Lines 28-43 in App.tsx)

```typescript
const [showLanding, setShowLanding] = useState(true);           // Line 28
const [isLoggedIn, setIsLoggedIn] = useState(false);           // Line 29
const [userRole, setUserRole] = useState<'student' | 'supervisor' | 'admin'>('student'); // Line 30
```

## Landing Page to Login Transition

### Landing Page Display

**Component:** `src/components/LandingPage.tsx`

**Render Condition (Lines 350-351 in App.tsx):**
```typescript
if (showLanding) {
  return <LandingPage onGetStarted={handleGetStarted} />;
}
```

**State Prerequisites:**
- `showLanding === true` (initial state)
- `isLoggedIn === false`

### Transition Flow

**Button Click:** User clicks "Get Started" button in LandingPage component

**Handler Function (Lines 50-52 in App.tsx):**
```typescript
const handleGetStarted = () => {
  setShowLanding(false);
};
```

**State Changes:**
- `showLanding` changes from `true` → `false`

**Next Component Rendered (Lines 354-370 in App.tsx):**
When `showLanding === false` and `isLoggedIn === false`, the login form is rendered:

```typescript
return (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
    <div className="w-full max-w-md">
      <LoginForm onLogin={handleLogin} />
    </div>
  </div>
);
```

## Login Form Behavior

### Component Details

**File:** `src/components/LoginForm.tsx`

**Props Interface:**
```typescript
{ onLogin: (role: 'student' | 'supervisor' | 'admin') => void }
```

### Internal State (Lines 6-9 in LoginForm.tsx)

```typescript
const [email, setEmail] = useState(DEMO_CREDENTIALS.student.id);      // Line 6
const [password, setPassword] = useState(DEMO_CREDENTIALS.student.password); // Line 7
const [role, setRole] = useState<'student' | 'supervisor' | 'admin'>('student'); // Line 8
const [error, setError] = useState<string>('');                       // Line 9
```

**Initial Values:**
- `email`: `'s4400123'` (from `src/constants/demoUsers.ts` Line 10)
- `password`: `'student123'` (from `src/constants/demoUsers.ts` Line 13)
- `role`: `'student'`
- `error`: `''` (empty string)

### Form Submission Flow

**1. User Action:** Submits the login form (Lines 63-180 in LoginForm.tsx)

**2. Event Handler (Lines 19-32 in LoginForm.tsx):**
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
  
  // Validate credentials
  const validation = validateCredentials(email, password);
  
  if (validation.valid && validation.role) {
    console.log('Login successful:', { user: validation.user, role: validation.role });
    onLogin(validation.role);  // ← Calls parent handler
  } else {
    setError('Invalid credentials. Please use the demo credentials provided above.');
  }
};
```

**3. Credential Validation (Lines 129-150 in src/constants/demoUsers.ts):**

Function: `validateCredentials(userId: string, password: string)`

Returns:
```typescript
{
  valid: boolean;
  role?: 'student' | 'supervisor' | 'admin';
  user?: typeof DEMO_CREDENTIALS[keyof typeof DEMO_CREDENTIALS];
}
```

Checks against:
- Student: `s4400123` / `student123`
- Supervisor: `e9412301` / `supervisor123`
- Admin: `admin` / `admin123`

**4. Parent Handler Called (Lines 45-48 in App.tsx):**

```typescript
const handleLogin = (role: 'student' | 'supervisor' | 'admin') => {
  setUserRole(role);    // Updates the role
  setIsLoggedIn(true);  // Sets logged-in state
};
```

**State Changes:**
- `userRole` → `'student'` | `'supervisor'` | `'admin'` (based on validated credentials)
- `isLoggedIn` → `true`

## Post-Login Branching

### Conditional Rendering Logic (Lines 209-347 in App.tsx)

**Main Condition (Line 209):**
```typescript
if (isLoggedIn) {
  // Role-based routing
}
```

### Role-Based Dashboard Routing

**1. SUPERVISOR ROLE (Lines 211-322)**

**Condition:**
```typescript
if (userRole === 'supervisor') {
  // Supervisor views
}
```

**Default Dashboard (Lines 310-322):**
```typescript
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

**Component File:** `src/components/SupervisorDashboard.tsx`

**2. ADMIN ROLE (Lines 324-344)**

**Condition:**
```typescript
if (userRole === 'admin') {
  switch (adminView) {
    case 'dashboard':
      return <AdminDashboard onNavigate={setAdminView} onLogout={handleLogout} />;
    // ... other admin views
  }
}
```

**Component File:** `src/components/AdminDashboard.tsx`

**State Used:** `adminView` (Line 40 in App.tsx)
```typescript
const [adminView, setAdminView] = useState<'dashboard' | 'projects' | 'users' | 'llm-config' | 'llm-monitor' | 'prompts' | 'calendar'>('dashboard');
```

**3. STUDENT ROLE (Line 347)**

**Default case (when not supervisor or admin):**
```typescript
return <Dashboard onSessionClick={handleSessionClick} onViewHistory={handleViewHistory} onLogout={handleLogout} />;
```

**Component File:** `src/components/Dashboard.tsx`

## Logout Flow

### Logout Handler (Lines 54-67 in App.tsx)

```typescript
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
  setShowLanding(true);  // Returns to landing page
};
```

**State Reset:**
- Resets ALL navigation states
- Sets `showLanding` to `true`
- User returns to LandingPage component

**Triggered From:**
- Dashboard header logout button
- SupervisorDashboard header logout button
- AdminDashboard header logout button

## Authentication Data Source

### Demo Credentials File

**File:** `src/constants/demoUsers.ts`

**Exported Constants (Lines 8-31):**

```typescript
export const DEMO_CREDENTIALS = {
  student: {
    id: 's4400123',
    name: 'Ali Rezaei',
    email: 'ali.rezaei@student.vu.edu.au',
    password: 'student123',
    role: 'student' as const
  },
  supervisor: {
    id: 'e9412301',
    name: 'Dr. Jane Smith',
    email: 'jane.smith@vu.edu.au',
    password: 'supervisor123',
    department: 'Computer Science',
    role: 'supervisor' as const
  },
  admin: {
    id: 'admin',
    name: 'System Administrator',
    email: 'admin@vu.edu.au',
    password: 'admin123',
    role: 'admin' as const
  }
};
```

**Auto-Fill Behavior (Lines 11-17 in LoginForm.tsx):**

When user selects a role radio button:
```typescript
const handleRoleChange = (newRole: 'student' | 'supervisor' | 'admin') => {
  setRole(newRole);
  // Auto-fill credentials based on role
  setEmail(DEMO_CREDENTIALS[newRole].id);
  setPassword(DEMO_CREDENTIALS[newRole].password);
  setError('');
};
```

## Where to Integrate Real Authentication

### Current Implementation: Client-Side Mock Authentication

**Location:** `src/components/LoginForm.tsx` (Lines 24-28)

```typescript
const validation = validateCredentials(email, password);

if (validation.valid && validation.role) {
  onLogin(validation.role);
}
```

### Proposed Real Authentication Integration

#### 1. API Call Location

**File to Modify:** `src/components/LoginForm.tsx`

**Function to Replace:** `handleSubmit` (Lines 19-32)

**Proposed Implementation:**

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
  setLoading(true); // Add loading state
  
  try {
    // Replace mock validation with API call
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role })
    });
    
    const data = await response.json();
    
    if (response.ok && data.token) {
      // Store authentication token
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userRole', data.role);
      localStorage.setItem('userId', data.userId);
      
      // Call parent login handler
      onLogin(data.role);
    } else {
      setError(data.message || 'Invalid credentials');
    }
  } catch (error) {
    setError('Login failed. Please try again.');
  } finally {
    setLoading(false);
  }
};
```

#### 2. Expected API Endpoint

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "s4400123",
  "password": "student123",
  "role": "student"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "student",
  "userId": "s4400123",
  "user": {
    "id": "s4400123",
    "name": "Ali Rezaei",
    "email": "ali.rezaei@student.vu.edu.au"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

#### 3. Session/Token Management

**Storage Location:** Browser `localStorage` or HTTP-only cookies

**Token Usage:**
- Store JWT token after successful login
- Include token in Authorization header for all API requests
- Validate token on app initialization

**File to Add Token Check:** `src/App.tsx`

Add `useEffect` hook to check for existing session:

```typescript
useEffect(() => {
  const token = localStorage.getItem('authToken');
  const role = localStorage.getItem('userRole');
  
  if (token && role) {
    // Validate token with backend
    fetch('/api/auth/verify', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.valid) {
          setUserRole(role as 'student' | 'supervisor' | 'admin');
          setIsLoggedIn(true);
          setShowLanding(false);
        } else {
          localStorage.clear();
        }
      });
  }
}, []);
```

#### 4. Protected Route Pattern

**Current:** State-based conditional rendering (no protection)

**Recommended Addition:** Token validation before rendering protected components

**Files to Modify:**
- `src/App.tsx`: Add token check before rendering dashboards
- All dashboard components: Validate token on mount

#### 5. Logout Enhancement

**File:** `src/App.tsx` (Lines 54-67)

**Add API Call:**
```typescript
const handleLogout = async () => {
  const token = localStorage.getItem('authToken');
  
  // Call logout endpoint to invalidate token
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  // Clear local storage
  localStorage.clear();
  
  // Reset all states (existing code)
  setIsLoggedIn(false);
  setUserRole('student');
  // ... rest of state resets
};
```

## Summary: Login Flow Trace

```
User Action: Click "Get Started" on Landing Page
  ↓
Handler: handleGetStarted() in App.tsx (Line 50)
  ↓
State Change: showLanding = false
  ↓
Component Rendered: LoginForm (Line 367)
  ↓
User Action: Select role, enter credentials, submit form
  ↓
Handler: handleSubmit() in LoginForm.tsx (Line 19)
  ↓
Validation: validateCredentials() in demoUsers.ts (Line 129)
  ↓
If Valid: onLogin(role) called (Line 28 in LoginForm.tsx)
  ↓
Parent Handler: handleLogin(role) in App.tsx (Line 45)
  ↓
State Changes: 
  - userRole = role
  - isLoggedIn = true
  ↓
Conditional Rendering: Based on userRole (Lines 211-347)
  ↓
Component Rendered:
  - Student → Dashboard
  - Supervisor → SupervisorDashboard
  - Admin → AdminDashboard
```
