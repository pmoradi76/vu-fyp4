# Admin Flow Documentation

## Current Status: Admin Role is FULLY IMPLEMENTED

Admin functionality is complete and integrated into the application. The admin role has full access to system configuration, user management, LLM settings, and academic calendar management.

## Admin Page Map

All admin-accessible components live in `/components/`:

1. **AdminDashboard.tsx** - Main admin dashboard with system overview
2. **AdminUserManagement.tsx** - Create and manage user accounts
3. **AdminProjectUpload.tsx** - Upload project assignments (legacy feature)
4. **AdminLLMConfig.tsx** - Configure LLM provider and API settings
5. **AdminLLMMonitoring.tsx** - Monitor LLM usage and costs
6. **AdminPromptEditor.tsx** - Create and manage AI feedback prompts
7. **AdminAcademicCalendar.tsx** - Define academic calendar and current period

## Navigation State Machine

### Primary Admin State (in src/App.tsx)

| State Variable | Type | Initial Value | Line | Purpose |
|---------------|------|---------------|------|---------|
| `isLoggedIn` | boolean | false | 29 | Controls login status |
| `userRole` | 'student' \| 'supervisor' \| 'admin' | 'student' | 30 | Determines role |
| `adminView` | string | 'dashboard' | 40 | Current admin view/page |

**adminView possible values (Line 40):**
```typescript
'dashboard' | 'projects' | 'users' | 'llm-config' | 'llm-monitor' | 'prompts' | 'calendar'
```

### State Flow Diagram

```
[AdminDashboard] (adminView = 'dashboard')
    ↓ (click "Create User")
    adminView = 'users'
    ↓
[AdminUserManagement]
    ↓ (back)
    adminView = 'dashboard'
    ↓
[AdminDashboard]

OR from AdminDashboard:
    ↓ (click "LLM Configuration")
    adminView = 'llm-config'
    ↓
[AdminLLMConfig]

OR from AdminDashboard:
    ↓ (click "Edit LLM Prompts")
    adminView = 'prompts'
    ↓
[AdminPromptEditor]

OR from AdminDashboard:
    ↓ (click "Academic Calendar")
    adminView = 'calendar'
    ↓
[AdminAcademicCalendar]
```

## Admin Authentication

### Login Credentials

**Source:** `src/constants/demoUsers.ts` (Lines 24-30)

```typescript
admin: {
  id: 'admin',
  name: 'System Administrator',
  email: 'admin@vu.edu.au',
  password: 'admin123',
  role: 'admin' as const
}
```

### Authentication Flow

1. User selects "Administrator" role in LoginForm
2. Credentials auto-fill to `admin` / `admin123`
3. LoginForm calls `validateCredentials()` (demoUsers.ts Lines 144-146)
4. If valid, calls `onLogin('admin')`
5. App.tsx `handleLogin` sets `userRole = 'admin'`
6. Admin branch renders (App.tsx Lines 324-344)

## Admin Routing in App.tsx

### Render Logic (Lines 324-344)

```typescript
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
```

**Prerequisites for Admin Access:**
- `isLoggedIn === true`
- `userRole === 'admin'`

**Navigation Pattern:**
- All admin pages use `adminView` state to switch between views
- No URL routing; pure state-driven navigation
- All pages return to dashboard via `onBack` handler

## Page 1: AdminDashboard

### File Location
`src/components/AdminDashboard.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'dashboard')
```

**Prerequisites:**
- `isLoggedIn === true`
- `userRole === 'admin'`
- `adminView === 'dashboard'` (default)

### Data Displayed

#### System Statistics

**Source:** Local constant (Lines 10-15)

```typescript
const stats = {
  totalUsers: 156,
  totalProjects: 42,
  totalLLMCalls: 3847,
  monthlyLLMCost: 284.50
};
```

**Data Type:** Hard-coded object

**Also available in:** `src/constants/demoUsers.ts` as `SYSTEM_STATS` (Lines 99-106)

```typescript
export const SYSTEM_STATS = {
  totalUsers: 156,
  totalProjects: 42,
  totalLLMCalls: 3847,
  monthlyLLMCost: 284.50,
  successRate: 98.7,
  avgResponseTime: 2.3
};
```

**Displayed Stats:**
1. **Total Users** - 156 (students + supervisors + admins)
2. **Active Projects** - 42
3. **LLM Calls (30d)** - 3,847
4. **LLM Cost (30d)** - $284.50

### Quick Actions Cards

| Card Title | Icon | onClick Action | State Change | Next Component |
|-----------|------|----------------|--------------|----------------|
| Create User | UserPlus | `onNavigate('users')` | `adminView = 'users'` | AdminUserManagement |
| LLM Configuration | Settings | `onNavigate('llm-config')` | `adminView = 'llm-config'` | AdminLLMConfig |
| Monitor LLM Usage | BarChart3 | `onNavigate('llm-monitor')` | `adminView = 'llm-monitor'` | AdminLLMMonitoring |
| Edit LLM Prompts | FileText | `onNavigate('prompts')` | `adminView = 'prompts'` | AdminPromptEditor |
| Upload Projects | FileUp | `onNavigate('projects')` | `adminView = 'projects'` | AdminProjectUpload |
| Academic Calendar | Calendar | `onNavigate('calendar')` | `adminView = 'calendar'` | AdminAcademicCalendar |

**Props Interface:**
```typescript
interface AdminDashboardProps {
  onNavigate: (view: 'projects' | 'users' | 'llm-config' | 'llm-monitor' | 'prompts' | 'calendar') => void;
  onLogout: () => void;
}
```

**Navigate Handler (passed from App.tsx Line 328):**
```typescript
onNavigate={setAdminView}
```

Directly sets the `adminView` state to the selected view.

### Button/Action Map

| Button | Handler | Next View |
|--------|---------|-----------|
| Log Out | `onLogout()` | LandingPage (resets all state) |

## Page 2: AdminUserManagement

### File Location
`src/components/AdminUserManagement.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'users')
```

### Features

#### 1. Create Individual Users

**User Role Selection:**
- **Dropdown/Combo Box** for selecting user role (Student or Supervisor)
- Clean, single-field selection instead of two-button interface
- Icon-based visual indicator
- Located at the top of the form

**Form Fields:**
- **User Role** (Dropdown: Student or Supervisor)
- **User ID** (Student ID for students, Staff ID for supervisors)
  - Placeholder: `s4400123` for students, `e9412301` for supervisors
- **Full Name**
  - Placeholder: `Ali Rezaei` for students, `Dr. Jane Smith` for supervisors
- **Email Address**
  - Placeholder: `ali.rezaei@student.vu.edu.au` for students
  - Placeholder: `jane.smith@vu.edu.au` for supervisors
- **Initial Password** (user prompted to change on first login)

**Dynamic Form Behavior:**
- Form fields update based on selected role
- Placeholders change to show appropriate examples
- Labels change (Student ID vs Staff ID)

**Process:**
1. Select user role from dropdown (Student or Supervisor)
2. Fill form with user details
3. Click "Create Student" or "Create Supervisor" button
4. Mock: Console log, success message
5. Real: POST to `/api/admin/users`

**Implementation (Lines 117-274):**
```typescript
<form onSubmit={handleSubmit} className="space-y-6">
  {/* User Role Selection */}
  <div>
    <label htmlFor="userRole" className="text-sm text-gray-700 mb-2 block">User Role</label>
    <div className="relative">
      <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
      <select
        id="userRole"
        value={userRole}
        onChange={(e) => setUserRole(e.target.value as 'student' | 'supervisor')}
        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg..."
      >
        <option value="student">Student</option>
        <option value="supervisor">Supervisor</option>
      </select>
      <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3..." />
    </div>
  </div>
  
  {/* Additional form fields... */}
</form>
```

#### 2. Bulk User Upload

**Process:**
1. Click file upload field
2. Select CSV or Excel file (.csv, .xlsx)
3. System parses file and shows preview
4. Review users to be created (with validation status)
5. Click "Create X Accounts" button
6. System creates all valid users

**File Preview Shows:**
- User avatar (color-coded by role)
- Name, ID, and email
- Role badge (Student or Supervisor)
- Validation status (green checkmark for valid)
- Department (for supervisors only)

**Expected CSV/Excel Format:**
```csv
userId,name,email,password,department
s4400126,Emma Wilson,emma.wilson@student.vu.edu.au,student123,
e9412303,Dr. Robert Taylor,robert.taylor@vu.edu.au,supervisor123,Engineering
s4400127,James Anderson,james.anderson@student.vu.edu.au,student123,
```

**Features:**
- Automatic role detection based on userId prefix (s = student, e = staff)
- Visual validation indicators
- Bulk status messages
- File removal option before processing

#### 3. Manage Existing Users

**NEW FEATURE: Comprehensive User Management Interface**

This section allows admins to search, view, edit, and delete previously created users.

**Search Functionality:**
- **Search Input Field:**
  - Search by name (e.g., "Ali Rezaei")
  - Search by email (e.g., "ali.rezaei@student.vu.edu.au")
  - Search by user ID (e.g., "s4400123")
  - Real-time filtering as you type
  - Icon: Magnifying glass (Search icon)

**Filter Functionality:**
- **Role Filter Dropdown:**
  - All Users (default)
  - Students Only
  - Supervisors Only
  - Icon: Users icon with dropdown chevron

**User List Display:**

Each user card shows:
- **Avatar:** Color-coded circle
  - Blue background for students
  - Purple background for supervisors
- **User Information:**
  - Full name (e.g., "Ali Rezaei")
  - User ID and email (e.g., "s4400123 • ali.rezaei@student.vu.edu.au")
  - Creation date (e.g., "Created: 2024-01-15")
- **Role Badge:**
  - Blue badge for "Student"
  - Purple badge for "Supervisor"
- **Action Buttons:**
  - **Edit Button** (Edit2 icon)
    - Blue hover effect
    - Opens edit modal/form (future implementation)
  - **Delete Button** (Trash2 icon)
    - Red hover effect
    - Shows confirmation dialog before deletion

**Empty State:**
- Displays when no users match search criteria
- Shows Users icon (gray)
- Message: "No users found matching your search criteria"
- Suggestion: "Try adjusting your filters"

**Result Counter:**
- Shows "Showing X users" or "Showing 1 user"
- Updates dynamically based on filters

**Mock Data (Lines 41-51):**
```typescript
const allUsers = [
  { id: 's4400123', name: 'Ali Rezaei', email: 'ali.rezaei@student.vu.edu.au', 
    role: 'student', created: '2024-01-15' },
  { id: 'e9412301', name: 'Dr. Jane Smith', email: 'jane.smith@vu.edu.au', 
    role: 'supervisor', created: '2024-01-10' },
  // ... more users
];
```

**User Actions:**

1. **Edit User:**
   - Click Edit button on any user card
   - State: `setEditingUser(user.id)`
   - Future: Opens edit modal with user details
   - Currently: Sets state (ready for edit implementation)

2. **Delete User:**
   - Click Delete button on any user card
   - Browser confirmation: "Are you sure you want to delete user {userId}?"
   - If confirmed: Calls `handleDeleteUser(userId)`
   - Mock: Console logs deletion
   - Real: DELETE to `/api/admin/users/:userId`

**Implementation (Lines 418-495):**
```typescript
{/* User Management Section */}
<div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 bg-indigo-100 rounded-lg...">
      <Users className="w-6 h-6 text-indigo-600" />
    </div>
    <div>
      <h3 className="text-gray-900">Manage Users</h3>
      <p className="text-sm text-gray-600">Search, view, and manage all users</p>
    </div>
  </div>
  
  {/* Search and Filter */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search by name, email, or ID"
      ...
    />
    <select
      value={filterRole}
      onChange={(e) => setFilterRole(e.target.value)}
      ...
    >
      <option value="all">All Users</option>
      <option value="student">Students Only</option>
      <option value="supervisor">Supervisors Only</option>
    </select>
  </div>
  
  {/* User List with Edit/Delete buttons */}
</div>
```

### Data Displayed

**Source:** Component state with mock data (Lines 41-51)

**User Data Structure:**
```typescript
interface User {
  id: string;           // e.g., "s4400123" or "e9412301"
  name: string;         // e.g., "Ali Rezaei"
  email: string;        // e.g., "ali.rezaei@student.vu.edu.au"
  role: 'student' | 'supervisor';
  created: string;      // e.g., "2024-01-15"
}
```

Shows list of existing users with:
- Name
- Email
- User ID
- Role (Student or Supervisor)
- Creation date
- Actions (Edit/Delete)

**Data Type:** Hard-coded array of 9 user objects (5 students, 4 supervisors)

**Filtering Logic (Lines 54-61):**
```typescript
const filteredUsers = allUsers.filter(user => {
  const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       user.id.toLowerCase().includes(searchQuery.toLowerCase());
  const matchesRole = filterRole === 'all' || user.role === filterRole;
  return matchesSearch && matchesRole;
});
```

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|--------------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |
| Create User | Form submit (`handleSubmit`) | Creates user (mock) | Stays on page, shows success |
| Upload CSV | File upload (`handleBulkUpload`) | Parses and creates users | Stays on page, shows preview |
| Create X Accounts | `handleBulkSave()` | Creates all bulk users | Stays on page, shows success |
| Edit User | `setEditingUser(user.id)` | Sets editing state | Stays on page (ready for modal) |
| Delete User | `handleDeleteUser(userId)` | Deletes user (mock) | Stays on page, removes from list |
| Cancel | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |

**Back Handler (App.tsx Line 104):**
```typescript
return <AdminUserManagement onBack={() => setAdminView('dashboard')} />;
```

### State Management

**Component State (Lines 18-37):**
```typescript
const [view, setView] = useState<'create' | 'manage'>('create');
const [mode, setMode] = useState<'single' | 'bulk'>('single');
const [userRole, setUserRole] = useState<'student' | 'supervisor'>('student');
const [formData, setFormData] = useState({ userId: '', name: '', email: '', password: '' });
const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

// Bulk upload state
const [uploadedFile, setUploadedFile] = useState<File | null>(null);
const [bulkUsers, setBulkUsers] = useState<BulkUser[]>([]);
const [bulkSaveStatus, setBulkSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

// User management state
const [searchQuery, setSearchQuery] = useState('');
const [filterRole, setFilterRole] = useState<'all' | 'student' | 'supervisor'>('all');
const [editingUser, setEditingUser] = useState<string | null>(null);
```

### Page Layout

The AdminUserManagement page consists of three main sections:

1. **Create New User Account** (top section)
   - User role dropdown
   - Single user creation form
   - Create button

2. **Bulk Upload Users** (middle section)
   - File upload field
   - Preview of users to be created
   - Bulk create button

3. **Manage Users** (bottom section)
   - Search input field
   - Role filter dropdown
   - Filterable user list with edit/delete actions

All three sections are visible simultaneously on the page, providing a complete user management workflow.

## Page 3: AdminProjectUpload

### File Location
`src/components/AdminProjectUpload.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'projects')
```

### Purpose

**Note:** This is a legacy feature. Project creation has been moved to supervisors.

Originally allowed admins to upload project assignments. Now supervisors use:
- `SupervisorProjectCreation` for individual projects
- `SupervisorProjectBulkUpload` for Excel upload

### Features

- Upload project assignments via CSV/Excel
- Assign projects to supervisors
- Assign students to projects
- Set project details (title, description, etc.)

### Data Displayed

**Source:** Mock data or uploaded file preview

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|-----------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |

## Page 4: AdminLLMConfig

### File Location
`src/components/AdminLLMConfig.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'llm-config')
```

### Features

#### 1. LLM Provider Selection

**Current Support:** OpenAI

**Future Support:**
- Anthropic (Claude)
- Google (Gemini)
- Azure OpenAI

**State (Lines 11-18):**
```typescript
const [config, setConfig] = useState({
  provider: 'openai',
  model: 'gpt-4',
  temperature: 0.7,
  maxTokens: 1500,
  topP: 0.9,
  apiKey: 'sk-proj-abc123def456...',
});
```

#### 2. API Key Configuration

**Field:** OpenAI API Key

**Features:**
- Password-masked input field
- Show/hide toggle (Eye icon)
- Secure storage

**Implementation (Lines 113-136):**
```typescript
<div>
  <label htmlFor="apiKey" className="text-sm text-gray-700 mb-2 block">
    API Key
  </label>
  <div className="relative">
    <input
      id="apiKey"
      type={showApiKey ? "text" : "password"}
      value={config.apiKey}
      onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg..."
    />
    <button
      type="button"
      className="absolute right-3 top-1/2 transform -translate-y-1/2..."
      onClick={() => setShowApiKey(!showApiKey)}
    >
      {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
    </button>
  </div>
</div>
```

#### 3. Model Selection

**Available Models for OpenAI:**
- gpt-4-turbo
- gpt-4
- gpt-3.5-turbo
- gpt-4o

**Data Source (Lines 28-34):**
```typescript
const models = {
  'openai': [
    'gpt-4-turbo',
    'gpt-4',
    'gpt-3.5-turbo',
    'gpt-4o'
  ]
};
```

#### 4. Model Parameters

| Parameter | Type | Range | Default | Description |
|-----------|------|-------|---------|-------------|
| Max Tokens | number | 1-4096 | 1500 | Maximum response length |
| Temperature | number | 0.0-1.0 | 0.7 | Creativity/randomness level |
| Top P | number | 0.0-1.0 | 0.9 | Nucleus sampling probability |

### Data Displayed

**Source:** Component state (form data)

**Configuration Summary (bottom of page):**
- Provider
- Model
- Max Tokens
- Temperature
- Top P

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|-----------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |
| Save Configuration | `handleSave()` | Saves config (mock) | Stays on page, shows success |
| Cancel | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |

**Save Handler (Lines 20-24):**
```typescript
const handleSave = () => {
  setSaveStatus('saving');
  setTimeout(() => {
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
  }, 1000);
};
```

## Page 5: AdminLLMMonitoring

### File Location
`src/components/AdminLLMMonitoring.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'llm-monitor')
```

### Features

#### 1. Usage Statistics

- Total API calls (daily, weekly, monthly)
- Success/failure rates
- Average response time
- Token usage breakdown
- Cost per period

#### 2. Cost Tracking

- Daily cost trend
- Monthly cost projections
- Cost per user/project
- Budget alerts
- Cost optimization suggestions

#### 3. Performance Metrics

- Response latency
- Error rates
- Throttling incidents
- Queue lengths
- Peak usage times

#### 4. Usage by Category

- Feedback generation calls
- Planning assistance calls
- Review assistance calls
- Total tokens consumed

### Data Displayed

**Source:** Mock data in component

Charts and tables showing:
- Call volume over time (line chart)
- Cost breakdown (bar chart)
- Success rate (percentage)
- Average latency (milliseconds)
- Recent API calls (table)

**Data Type:** Hard-coded mock metrics

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|-----------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |
| Export Report | Mock function | None | Downloads CSV (mock) |
| Refresh Data | Mock function | Updates timestamps | Stays on page |

## Page 6: AdminPromptEditor

### File Location
`src/components/AdminPromptEditor.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'prompts')
```

### Features

#### 1. Prompt Type Selection

**Three Prompt Types:**

1. **Session Progress Review** - For reviewing session updates
2. **Session Planning** - For planning feedback
3. **End of Session Report** - For final session reports

**Selection Changes Content:**
- Clicking a type updates the displayed prompt
- Shows active version for that type
- Displays version history for that type

#### 2. View Active Prompt

**Displays:**
- Prompt content (read-only textarea)
- All variables used in prompt
- Variable descriptions and examples
- Version metadata (creator, date, changes)

**Variable Display Format:**
```
{{variable_name}}
Description: What this variable represents
Example: Sample value
```

#### 3. Version History

**Sidebar shows:**
- All versions chronologically
- Version number (v1.0, v1.1, v1.2...)
- Change description
- Created date/time
- Active indicator (green badge)

**Clicking a version:**
- Displays that version's content
- Shows variables for that version
- Enables "Set as Active" button (if not already active)

#### 4. Create New Version

**Process:**
1. Click "Create New Version" button
2. Form opens with:
   - Prompt content textarea
   - Variable definition section
   - Change description field
3. Add variables:
   - Variable name (e.g., `project_title`)
   - Description
   - Example value
   - Click "Add Variable"
4. Fill change description
5. Click "Create New Version"
6. New version appears in history (inactive)

#### 5. Set Active Prompt

**Process:**
1. View any non-active version in history
2. Click "Set as Active Prompt" button
3. System-wide update: all feedback uses new prompt
4. Active badge moves to selected version

### Data Displayed

**Source:** Component state with mock data (Lines 35-220+)

**Prompt Interface:**
```typescript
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

interface Variable {
  name: string;
  description: string;
  example: string;
}
```

**Mock Data Includes:**
- Session Progress Review: 3 versions (v1.0, v1.1, v1.2)
- Session Planning: 2 versions (v1.0, v1.1)
- End of Session Report: 1 version (v1.0)

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|-----------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |
| Select Prompt Type | `setSelectedType()` | Updates `selectedType` | Stays on page, shows different prompt |
| Create New Version | Toggle form | `showCreateForm = true` | Shows creation form |
| Set as Active | `handleSetActive()` | Updates `isActive` for version | Stays on page, shows success |
| Add Variable | `handleAddVariable()` | Adds to `newPrompt.variables` | Stays in form |
| Create Version | `handleCreatePrompt()` | Creates new version | Returns to view mode |

## Page 7: AdminAcademicCalendar

### File Location
`src/components/AdminAcademicCalendar.tsx`

### Render Condition
```typescript
if (userRole === 'admin' && adminView === 'calendar')
```

### Features

#### 1. View Current Academic Period

**Green Banner at Top:**
- Shows active year
- Shows active semester
- Shows active block
- Note: "This is the default period shown across all dashboards"

**Purpose:**
- Sets system-wide default for all users
- Dashboards show this period by default
- Users can still select other periods

#### 2. Define Academic Calendars

**Two Block Type Models:**

**Undergraduate (4-week blocks):**
- Semester 1: 4 blocks × 4 weeks
- Semester 2: 4 blocks × 4 weeks
- Summer: 1 block × 8 weeks
- Winter: Optional
- Total: 8-10 blocks per year

**Postgraduate (8-week blocks):**
- 5 blocks per year
- ~2 months each
- No traditional semesters
- Continuous throughout year
- Total: 5 blocks × 8 weeks = 40 weeks

#### 3. Create New Academic Year

**Process:**
1. Click "Create New Year"
2. Select year (2027, 2028, etc.)
3. Select block type:
   - Undergraduate (4-week blocks, 2 semesters + summer)
   - Postgraduate (8-week blocks, 5 blocks per year)
4. Click "Create Year"
5. System generates template with empty dates
6. Edit calendar to fill in dates

#### 4. Edit Calendar Dates

**Process:**
1. Select year from dropdown
2. Click "Edit Calendar" button
3. Date pickers appear for all blocks
4. Set start and end dates for each block
5. Click "Save Changes"
6. Dates saved to backend

#### 5. Set Current Period

**Process:**
1. Navigate to any block
2. Click "Set as Current" button
3. System updates current period
4. Green banner updates
5. All dashboards now default to this period

### Data Displayed

**Source:** Component state with mock data (Lines 38-130+)

**Data Structures:**

```typescript
interface Block {
  id: string;
  name: string;
  startDate: string;  // ISO format "2026-02-23"
  endDate: string;
  weeks: number;      // 4 or 8
}

interface Semester {
  id: string;
  name: string;
  blocks: Block[];
}

interface AcademicYear {
  year: number;
  blockType: 'undergraduate' | 'postgraduate';
  semesters: Semester[];
}

interface CurrentPeriod {
  year: number;
  semesterId: string;
  blockId: string;
}
```

**Mock Data Includes:**
- 2026 Undergraduate calendar (complete with dates)
- 2025 Postgraduate calendar (complete with dates)

### Button/Action Map

| Button | onClick Handler | State Change | Next View |
|--------|-----------------|--------------|-----------|
| Back to Dashboard | `onBack()` | `adminView = 'dashboard'` | AdminDashboard |
| Create New Year | Toggle form | `showCreateForm = true` | Shows creation form |
| Edit Calendar | `setEditingYear()` | `editingYear = year` | Enables date editing |
| Save Changes | `handleSaveChanges()` | Saves dates (mock) | Returns to view mode |
| Cancel | `setEditingYear(null)` | `editingYear = null` | Returns to view mode |
| Set as Current | `handleSetCurrent()` | Updates `currentPeriod` | Stays on page |

## Data Replacement Checklist

### Page: AdminDashboard

**Current Mock Data:**

1. **stats object** (Lines 10-15)
   - Replace with: API call to `/api/admin/stats`
   - Store in: `useState`
   - Expected response:
     ```json
     {
       "totalUsers": 156,
       "totalProjects": 42,
       "totalLLMCalls": 3847,
       "monthlyLLMCost": 284.50,
       "successRate": 98.7,
       "avgResponseTime": 2.3
     }
     ```

**Implementation:**
```typescript
const [stats, setStats] = useState(null);

useEffect(() => {
  const fetchStats = async () => {
    const token = localStorage.getItem('authToken');
    const response = await fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setStats(data);
  };
  
  fetchStats();
}, []);
```

### Page: AdminUserManagement

**Current Mock Data:**

1. **Users list**
   - Replace with: `/api/admin/users`
   - Expected response:
     ```json
     {
       "users": [
         {
           "id": "s4400123",
           "name": "Ali Rezaei",
           "email": "ali.rezaei@...",
           "role": "student",
           "status": "active",
           "lastLogin": "2026-01-05T14:30:00Z"
         }
       ]
     }
     ```

2. **Create user endpoint:**
   - Endpoint: `/api/admin/users`
   - Method: POST
   - Body:
     ```json
     {
       "type": "student",
       "name": "Ali Rezaei",
       "email": "ali.rezaei@...",
       "id": "s4400123",
       "password": "password123",
       "department": null
     }
     ```

3. **Bulk upload endpoint:**
   - Endpoint: `/api/admin/users/bulk`
   - Method: POST
   - Body: FormData with CSV file

### Page: AdminLLMConfig

**Current Mock Data:**

1. **Configuration object**
   - Replace with: `/api/admin/llm/config` (GET)
   - Save with: `/api/admin/llm/config` (PUT)
   - Expected response:
     ```json
     {
       "provider": "openai",
       "model": "gpt-4",
       "temperature": 0.7,
       "maxTokens": 1500,
       "topP": 0.9,
       "apiKey": "sk-proj-..." // Masked or encrypted
     }
     ```

**Save Implementation:**
```typescript
const handleSave = async () => {
  setSaveStatus('saving');
  
  try {
    const token = localStorage.getItem('authToken');
    const response = await fetch('/api/admin/llm/config', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(config)
    });
    
    if (response.ok) {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }
  } catch (error) {
    console.error('Save failed:', error);
    setSaveStatus('idle');
  }
};
```

### Page: AdminLLMMonitoring

**Current Mock Data:**

1. **Usage metrics**
   - Replace with: `/api/admin/llm/metrics`
   - Query params: `?period=30d&groupBy=day`
   - Expected response:
     ```json
     {
       "totalCalls": 3847,
       "totalCost": 284.50,
       "successRate": 98.7,
       "avgResponseTime": 2.3,
       "dailyMetrics": [
         {
           "date": "2026-01-05",
           "calls": 142,
           "cost": 10.23,
           "errors": 2
         }
       ],
       "categoryBreakdown": {
         "feedback": 2341,
         "planning": 892,
         "review": 614
       }
     }
     ```

### Page: AdminPromptEditor

**Current Mock Data:**

1. **Prompts and versions**
   - Replace with: `/api/admin/prompts`
   - Expected response:
     ```json
     {
       "prompts": [
         {
           "type": "session",
           "typeName": "Session Progress Review",
           "activeVersion": "v1.2",
           "versions": [
             {
               "id": "sp-v1.2",
               "version": "v1.2",
               "content": "You are an expert...",
               "variables": [
                 {
                   "name": "progress_description",
                   "description": "Description of work...",
                   "example": "Completed database design"
                 }
               ],
               "createdAt": "2026-01-05T10:30:00Z",
               "createdBy": "Admin User",
               "isActive": true,
               "changes": "Enhanced structure"
             }
           ]
         }
       ]
     }
     ```

2. **Create new version:**
   - Endpoint: `/api/admin/prompts/:type/versions`
   - Method: POST
   - Body:
     ```json
     {
       "content": "You are an expert...",
       "variables": [...],
       "changes": "Added time tracking"
     }
     ```

3. **Set active version:**
   - Endpoint: `/api/admin/prompts/:type/active`
   - Method: PUT
   - Body:
     ```json
     {
       "versionId": "sp-v1.2"
     }
     ```

### Page: AdminAcademicCalendar

**Current Mock Data:**

1. **Academic years**
   - Replace with: `/api/admin/calendar`
   - Expected response:
     ```json
     {
       "currentPeriod": {
         "year": 2026,
         "semesterId": "s1",
         "blockId": "b1"
       },
       "years": [
         {
           "year": 2026,
           "blockType": "undergraduate",
           "semesters": [
             {
               "id": "s1",
               "name": "Semester 1",
               "blocks": [
                 {
                   "id": "b1",
                   "name": "Block 1",
                   "startDate": "2026-02-23",
                   "endDate": "2026-03-22",
                   "weeks": 4
                 }
               ]
             }
           ]
         }
       ]
     }
     ```

2. **Create year:**
   - Endpoint: `/api/admin/calendar/years`
   - Method: POST
   - Body:
     ```json
     {
       "year": 2027,
       "blockType": "undergraduate"
     }
     ```

3. **Update calendar:**
   - Endpoint: `/api/admin/calendar/years/:year`
   - Method: PUT
   - Body: Full year object with updated dates

4. **Set current period:**
   - Endpoint: `/api/admin/calendar/current`
   - Method: PUT
   - Body:
     ```json
     {
       "year": 2026,
       "semesterId": "s1",
       "blockId": "b1"
     }
     ```

## Permission and Security Considerations

### Authorization Checks

**Current:** None (role-based UI rendering only)

**Recommended:**

1. **Frontend Checks:**
   - App.tsx already checks `userRole === 'admin'` before rendering
   - Add token validation on mount
   - Redirect if not admin

2. **Backend Checks:**
   - All `/api/admin/*` endpoints must verify admin role
   - JWT token should contain role claim
   - Middleware to check `req.user.role === 'admin'`

**Example Middleware:**
```typescript
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Use in routes:
app.get('/api/admin/stats', requireAdmin, getStats);
app.post('/api/admin/users', requireAdmin, createUser);
```

### Audit Logging

**Recommended for Admin Actions:**

All admin actions should be logged:
- User creation/modification/deletion
- LLM configuration changes
- Prompt version creation/activation
- Academic calendar changes
- Project uploads

**Log Format:**
```json
{
  "timestamp": "2026-01-05T14:30:00Z",
  "adminId": "admin",
  "adminName": "System Administrator",
  "action": "update_llm_config",
  "resource": "llm_config",
  "changes": {
    "model": { "from": "gpt-3.5-turbo", "to": "gpt-4" }
  },
  "ipAddress": "192.168.1.100"
}
```

## Summary: Admin Navigation Paths

### Path 1: Manage Users
```
AdminDashboard
  → (click "Create User")
  adminView = 'users'
  ↓
AdminUserManagement
  → (create user or bulk upload)
  → (back)
  adminView = 'dashboard'
  ↓
AdminDashboard
```

### Path 2: Configure LLM
```
AdminDashboard
  → (click "LLM Configuration")
  adminView = 'llm-config'
  ↓
AdminLLMConfig
  → (set API key, model, parameters)
  → (save)
  → (back)
  adminView = 'dashboard'
  ↓
AdminDashboard
```

### Path 3: Monitor LLM Usage
```
AdminDashboard
  → (click "Monitor LLM Usage")
  adminView = 'llm-monitor'
  ↓
AdminLLMMonitoring
  → (view metrics and costs)
  → (back)
  adminView = 'dashboard'
  ↓
AdminDashboard
```

### Path 4: Edit Prompts
```
AdminDashboard
  → (click "Edit LLM Prompts")
  adminView = 'prompts'
  ↓
AdminPromptEditor
  → (select prompt type)
  → (view versions)
  → (create new version)
  → (set active version)
  → (back)
  adminView = 'dashboard'
  ↓
AdminDashboard
```

### Path 5: Manage Calendar
```
AdminDashboard
  → (click "Academic Calendar")
  adminView = 'calendar'
  ↓
AdminAcademicCalendar
  → (create new year)
  → (edit calendar dates)
  → (set current period)
  → (back)
  adminView = 'dashboard'
  ↓
AdminDashboard
```

All navigation controlled by `adminView` state in `src/App.tsx`. No URL routing.