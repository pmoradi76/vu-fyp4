/**
 * Demo User Credentials and Constants
 * 
 * These constants are used throughout the application for demonstration purposes.
 * In production, these would be replaced with actual user authentication and database queries.
 */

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

// Student-specific constants
export const STUDENT_USER = {
  id: DEMO_CREDENTIALS.student.id,
  name: DEMO_CREDENTIALS.student.name,
  email: DEMO_CREDENTIALS.student.email,
  projectId: 1,
  projectTitle: 'AI-Driven Energy Optimisation System',
  supervisorId: DEMO_CREDENTIALS.supervisor.id,
  supervisorName: DEMO_CREDENTIALS.supervisor.name
};

// Supervisor-specific constants
export const SUPERVISOR_USER = {
  id: DEMO_CREDENTIALS.supervisor.id,
  name: DEMO_CREDENTIALS.supervisor.name,
  email: DEMO_CREDENTIALS.supervisor.email,
  department: DEMO_CREDENTIALS.supervisor.department,
  projectCount: 8,
  studentCount: 24
};

// Project constants
export const PROJECT_INFO = {
  id: 1,
  title: 'AI-Driven Energy Optimisation System',
  description: 'Development of a machine learning system to optimize energy consumption in smart buildings using real-time data analytics and predictive modeling.',
  studentId: STUDENT_USER.id,
  studentName: STUDENT_USER.name,
  supervisorId: SUPERVISOR_USER.id,
  supervisorName: SUPERVISOR_USER.name,
  totalSessions: 11,
  status: 'In Progress' as const,
  teamMembers: [
    {
      id: 's4400123',
      name: 'Ali Rezaei',
      email: 'ali.rezaei@student.vu.edu.au',
      role: 'Team Lead & ML Developer'
    },
    {
      id: 's4400126',
      name: 'Sara Nguyen',
      email: 'sara.nguyen@student.vu.edu.au',
      role: 'Data Engineer'
    },
    {
      id: 's4400127',
      name: 'John Lee',
      email: 'john.lee@student.vu.edu.au',
      role: 'Frontend Developer'
    }
  ]
};

// Additional demo students for supervisor view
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

// System statistics (for admin dashboard)
export const SYSTEM_STATS = {
  totalUsers: 156,
  totalProjects: 42,
  totalLLMCalls: 3847,
  monthlyLLMCost: 284.50,
  successRate: 98.7,
  avgResponseTime: 2.3
};

/**
 * Helper function to get user info by ID
 */
export function getUserById(userId: string) {
  if (userId === DEMO_CREDENTIALS.student.id) {
    return STUDENT_USER;
  }
  if (userId === DEMO_CREDENTIALS.supervisor.id) {
    return SUPERVISOR_USER;
  }
  
  // Check demo students
  const student = DEMO_STUDENTS.find(s => s.id === userId);
  if (student) return student;
  
  return null;
}

/**
 * Helper function to validate login credentials
 */
export function validateCredentials(userId: string, password: string): {
  valid: boolean;
  role?: 'student' | 'supervisor' | 'admin';
  user?: typeof DEMO_CREDENTIALS[keyof typeof DEMO_CREDENTIALS];
} {
  // Check student
  if (userId === DEMO_CREDENTIALS.student.id && password === DEMO_CREDENTIALS.student.password) {
    return { valid: true, role: 'student', user: DEMO_CREDENTIALS.student };
  }
  
  // Check supervisor
  if (userId === DEMO_CREDENTIALS.supervisor.id && password === DEMO_CREDENTIALS.supervisor.password) {
    return { valid: true, role: 'supervisor', user: DEMO_CREDENTIALS.supervisor };
  }
  
  // Check admin
  if (userId === DEMO_CREDENTIALS.admin.id && password === DEMO_CREDENTIALS.admin.password) {
    return { valid: true, role: 'admin', user: DEMO_CREDENTIALS.admin };
  }
  
  return { valid: false };
}