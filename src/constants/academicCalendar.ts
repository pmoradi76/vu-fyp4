/**
 * Victoria University Academic Calendar - Block Model
 * 
 * Each year has 8 blocks, each approximately 4 weeks with 11 sessions.
 * This system automatically detects the current block based on today's date.
 */

export interface AcademicBlock {
  id: string;
  name: string;
  displayName: string;
  startDate: Date;
  endDate: Date;
  year: number;
  semester: 'Summer' | 'Semester 1' | 'Winter' | 'Semester 2';
  blockNumber: number | null; // null for Summer/Winter blocks
  totalSessions: number;
}

/**
 * 2026 Academic Calendar
 */
export const BLOCKS_2026: AcademicBlock[] = [
  {
    id: '2026-summer',
    name: 'Summer Block',
    displayName: 'Summer Block (January—February)',
    startDate: new Date('2026-01-12'),
    endDate: new Date('2026-02-06'),
    year: 2026,
    semester: 'Summer',
    blockNumber: null,
    totalSessions: 11
  },
  {
    id: '2026-s1-b1',
    name: 'Semester 1 Block 1',
    displayName: 'Semester 1 Block 1 (February—March)',
    startDate: new Date('2026-02-16'),
    endDate: new Date('2026-03-13'),
    year: 2026,
    semester: 'Semester 1',
    blockNumber: 1,
    totalSessions: 11
  },
  {
    id: '2026-s1-b2',
    name: 'Semester 1 Block 2',
    displayName: 'Semester 1 Block 2 (March—April)',
    startDate: new Date('2026-03-16'),
    endDate: new Date('2026-04-17'),
    year: 2026,
    semester: 'Semester 1',
    blockNumber: 2,
    totalSessions: 11
  },
  {
    id: '2026-s1-b3',
    name: 'Semester 1 Block 3',
    displayName: 'Semester 1 Block 3 (April—May)',
    startDate: new Date('2026-04-27'),
    endDate: new Date('2026-05-22'),
    year: 2026,
    semester: 'Semester 1',
    blockNumber: 3,
    totalSessions: 11
  },
  {
    id: '2026-s1-b4',
    name: 'Semester 1 Block 4',
    displayName: 'Semester 1 Block 4 (May—June)',
    startDate: new Date('2026-05-25'),
    endDate: new Date('2026-06-19'),
    year: 2026,
    semester: 'Semester 1',
    blockNumber: 4,
    totalSessions: 11
  },
  {
    id: '2026-winter',
    name: 'Winter Block',
    displayName: 'Winter Block (June—July)',
    startDate: new Date('2026-06-29'),
    endDate: new Date('2026-07-24'),
    year: 2026,
    semester: 'Winter',
    blockNumber: null,
    totalSessions: 11
  },
  {
    id: '2026-s2-b1',
    name: 'Semester 2 Block 1',
    displayName: 'Semester 2 Block 1 (July—August)',
    startDate: new Date('2026-07-27'),
    endDate: new Date('2026-08-21'),
    year: 2026,
    semester: 'Semester 2',
    blockNumber: 1,
    totalSessions: 11
  },
  {
    id: '2026-s2-b2',
    name: 'Semester 2 Block 2',
    displayName: 'Semester 2 Block 2 (August—September)',
    startDate: new Date('2026-08-24'),
    endDate: new Date('2026-09-18'),
    year: 2026,
    semester: 'Semester 2',
    blockNumber: 2,
    totalSessions: 11
  },
  {
    id: '2026-s2-b3',
    name: 'Semester 2 Block 3',
    displayName: 'Semester 2 Block 3 (September—October)',
    startDate: new Date('2026-09-28'),
    endDate: new Date('2026-10-23'),
    year: 2026,
    semester: 'Semester 2',
    blockNumber: 3,
    totalSessions: 11
  },
  {
    id: '2026-s2-b4',
    name: 'Semester 2 Block 4',
    displayName: 'Semester 2 Block 4 (October—November)',
    startDate: new Date('2026-11-02'),
    endDate: new Date('2026-11-27'),
    year: 2026,
    semester: 'Semester 2',
    blockNumber: 4,
    totalSessions: 11
  }
];

/**
 * 2025 Academic Calendar (for historical data)
 */
export const BLOCKS_2025: AcademicBlock[] = [
  {
    id: '2025-summer',
    name: 'Summer Block',
    displayName: 'Summer Block (January—February)',
    startDate: new Date('2025-01-13'),
    endDate: new Date('2025-02-07'),
    year: 2025,
    semester: 'Summer',
    blockNumber: null,
    totalSessions: 11
  },
  {
    id: '2025-s1-b1',
    name: 'Semester 1 Block 1',
    displayName: 'Semester 1 Block 1 (February—March)',
    startDate: new Date('2025-02-17'),
    endDate: new Date('2025-03-14'),
    year: 2025,
    semester: 'Semester 1',
    blockNumber: 1,
    totalSessions: 11
  },
  {
    id: '2025-s1-b2',
    name: 'Semester 1 Block 2',
    displayName: 'Semester 1 Block 2 (March—April)',
    startDate: new Date('2025-03-17'),
    endDate: new Date('2025-04-18'),
    year: 2025,
    semester: 'Semester 1',
    blockNumber: 2,
    totalSessions: 11
  },
  {
    id: '2025-s1-b3',
    name: 'Semester 1 Block 3',
    displayName: 'Semester 1 Block 3 (April—May)',
    startDate: new Date('2025-04-28'),
    endDate: new Date('2025-05-23'),
    year: 2025,
    semester: 'Semester 1',
    blockNumber: 3,
    totalSessions: 11
  },
  {
    id: '2025-s1-b4',
    name: 'Semester 1 Block 4',
    displayName: 'Semester 1 Block 4 (May—June)',
    startDate: new Date('2025-05-26'),
    endDate: new Date('2025-06-20'),
    year: 2025,
    semester: 'Semester 1',
    blockNumber: 4,
    totalSessions: 11
  },
  {
    id: '2025-winter',
    name: 'Winter Block',
    displayName: 'Winter Block (June—July)',
    startDate: new Date('2025-06-30'),
    endDate: new Date('2025-07-25'),
    year: 2025,
    semester: 'Winter',
    blockNumber: null,
    totalSessions: 11
  },
  {
    id: '2025-s2-b1',
    name: 'Semester 2 Block 1',
    displayName: 'Semester 2 Block 1 (July—August)',
    startDate: new Date('2025-07-28'),
    endDate: new Date('2025-08-22'),
    year: 2025,
    semester: 'Semester 2',
    blockNumber: 1,
    totalSessions: 11
  },
  {
    id: '2025-s2-b2',
    name: 'Semester 2 Block 2',
    displayName: 'Semester 2 Block 2 (August—September)',
    startDate: new Date('2025-08-25'),
    endDate: new Date('2025-09-19'),
    year: 2025,
    semester: 'Semester 2',
    blockNumber: 2,
    totalSessions: 11
  },
  {
    id: '2025-s2-b3',
    name: 'Semester 2 Block 3',
    displayName: 'Semester 2 Block 3 (September—October)',
    startDate: new Date('2025-09-29'),
    endDate: new Date('2025-10-24'),
    year: 2025,
    semester: 'Semester 2',
    blockNumber: 3,
    totalSessions: 11
  },
  {
    id: '2025-s2-b4',
    name: 'Semester 2 Block 4',
    displayName: 'Semester 2 Block 4 (October—November)',
    startDate: new Date('2025-11-03'),
    endDate: new Date('2025-11-28'),
    year: 2025,
    semester: 'Semester 2',
    blockNumber: 4,
    totalSessions: 11
  }
];

/**
 * All available blocks (combine all years)
 */
export const ALL_BLOCKS: AcademicBlock[] = [...BLOCKS_2025, ...BLOCKS_2026];

/**
 * Get the current academic block based on today's date
 */
export function getCurrentBlock(referenceDate: Date = new Date()): AcademicBlock | null {
  const today = referenceDate;
  
  // Find the block that contains today's date
  const currentBlock = ALL_BLOCKS.find(block => {
    return today >= block.startDate && today <= block.endDate;
  });
  
  // If we're between blocks, return the next upcoming block
  if (!currentBlock) {
    const upcomingBlock = ALL_BLOCKS.find(block => today < block.startDate);
    return upcomingBlock || ALL_BLOCKS[ALL_BLOCKS.length - 1];
  }
  
  return currentBlock;
}

/**
 * Get blocks for a specific year
 */
export function getBlocksByYear(year: number): AcademicBlock[] {
  return ALL_BLOCKS.filter(block => block.year === year);
}

/**
 * Get blocks for a specific semester
 */
export function getBlocksBySemester(year: number, semester: 'Summer' | 'Semester 1' | 'Winter' | 'Semester 2'): AcademicBlock[] {
  return ALL_BLOCKS.filter(block => block.year === year && block.semester === semester);
}

/**
 * Get all unique years available
 */
export function getAvailableYears(): number[] {
  const years = new Set(ALL_BLOCKS.map(block => block.year));
  return Array.from(years).sort((a, b) => b - a); // Descending order
}

/**
 * Get all semesters for a specific year
 */
export function getSemestersForYear(year: number): string[] {
  const semesters = new Set(
    ALL_BLOCKS
      .filter(block => block.year === year)
      .map(block => block.semester)
  );
  
  // Return in chronological order
  const order = ['Summer', 'Semester 1', 'Winter', 'Semester 2'];
  return Array.from(semesters).sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

/**
 * Format date range for display
 */
export function formatBlockDateRange(block: AcademicBlock): string {
  const startDay = block.startDate.getDate();
  const startMonth = block.startDate.toLocaleString('en-US', { month: 'long' });
  const endDay = block.endDate.getDate();
  const endMonth = block.endDate.toLocaleString('en-US', { month: 'long' });
  const year = block.year;
  
  if (startMonth === endMonth) {
    return `${startDay}–${endDay} ${startMonth} ${year}`;
  } else {
    return `${startDay} ${startMonth} – ${endDay} ${endMonth} ${year}`;
  }
}

/**
 * Check if a block is in the past
 */
export function isBlockPast(block: AcademicBlock, referenceDate: Date = new Date()): boolean {
  return referenceDate > block.endDate;
}

/**
 * Check if a block is current
 */
export function isBlockCurrent(block: AcademicBlock, referenceDate: Date = new Date()): boolean {
  return referenceDate >= block.startDate && referenceDate <= block.endDate;
}

/**
 * Check if a block is upcoming
 */
export function isBlockUpcoming(block: AcademicBlock, referenceDate: Date = new Date()): boolean {
  return referenceDate < block.startDate;
}

/**
 * Get block status
 */
export function getBlockStatus(block: AcademicBlock, referenceDate: Date = new Date()): 'past' | 'current' | 'upcoming' {
  if (isBlockCurrent(block, referenceDate)) return 'current';
  if (isBlockPast(block, referenceDate)) return 'past';
  return 'upcoming';
}
