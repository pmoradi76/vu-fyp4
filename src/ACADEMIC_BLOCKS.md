# Victoria University Academic Block System

## 📅 Overview

Victoria University operates on a **Block Model** where each academic year is divided into **8 blocks**. Each block is approximately 4 weeks long and contains **11 sessions**.

---

## 🗓️ Block Structure

### 2026 Academic Calendar

| Block | Name | Dates | Sessions |
|-------|------|-------|----------|
| **1** | Summer Block (January—February) | 12 Jan – 6 Feb 2026 | 11 |
| **2** | Semester 1 Block 1 (February—March) | 16 Feb – 13 Mar 2026 | 11 |
| **3** | Semester 1 Block 2 (March—April) | 16 Mar – 17 Apr 2026 | 11 |
| **4** | Semester 1 Block 3 (April—May) | 27 Apr – 22 May 2026 | 11 |
| **5** | Semester 1 Block 4 (May—June) | 25 May – 19 Jun 2026 | 11 |
| **6** | Winter Block (June—July) | 29 Jun – 24 Jul 2026 | 11 |
| **7** | Semester 2 Block 1 (July—August) | 27 Jul – 21 Aug 2026 | 11 |
| **8** | Semester 2 Block 2 (August—September) | 24 Aug – 18 Sep 2026 | 11 |
| **9** | Semester 2 Block 3 (September—October) | 28 Sep – 23 Oct 2026 | 11 |
| **10** | Semester 2 Block 4 (October—November) | 2 Nov – 27 Nov 2026 | 11 |

---

## 📂 System Implementation

### File: `/constants/academicCalendar.ts`

This file contains:
- **BLOCKS_2026**: All blocks for 2026
- **BLOCKS_2025**: Historical blocks for 2025
- **Helper Functions**:
  - `getCurrentBlock()` - Automatically detects which block we're in based on today's date
  - `getAvailableYears()` - Returns all years with block data
  - `getSemestersForYear()` - Returns semesters for a specific year
  - `getBlocksBySemester()` - Returns blocks for a specific semester
  - `formatBlockDateRange()` - Formats block dates for display
  - `getBlockStatus()` - Returns 'current', 'past', or 'upcoming'

---

## 🎯 Supervisor Dashboard Features

### Current Block Detection
- When a supervisor logs in, the system **automatically detects** the current block
- The dashboard displays projects and data for the **current block** by default
- A **"Current Block"** badge is shown in green

### Historical Block Access
Supervisors can:
1. Click on the **Academic Block dropdown**
2. Select a **year** (2025, 2026, etc.)
3. Browse blocks organized by **semester**
4. View historical data from any previous block

### Block Status Indicators
- **Current Block**: Green badge, highlighted in green
- **Past Blocks**: Gray, marked as "Historical"
- **Upcoming Blocks**: Blue, marked as "Upcoming"

---

## 🔄 How It Works

### 1. Login
```typescript
// System automatically detects current block
const currentBlock = getCurrentBlock();
// Example: If today is March 1, 2026 → "Semester 1 Block 1"
```

### 2. Block Filtering
```typescript
// Supervisor can change to any block
setSelectedBlock(block);
// Dashboard updates to show data for that block
```

### 3. Date-Based Logic
```typescript
// System checks if today falls within block dates
isBlockCurrent(block); // true if we're in this block
isBlockPast(block);    // true if block has ended
isBlockUpcoming(block); // true if block hasn't started yet
```

---

## 📊 Block Data Structure

```typescript
interface AcademicBlock {
  id: string;                    // e.g., "2026-s1-b1"
  name: string;                  // e.g., "Semester 1 Block 1"
  displayName: string;           // e.g., "Semester 1 Block 1 (February—March)"
  startDate: Date;               // Start date
  endDate: Date;                 // End date
  year: number;                  // 2026
  semester: string;              // "Semester 1", "Semester 2", "Summer", "Winter"
  blockNumber: number | null;    // 1, 2, 3, 4, or null for Summer/Winter
  totalSessions: number;         // Always 11
}
```

---

## 🎓 Student View

Students see:
- Their **current block's** 11 sessions
- Cannot switch blocks (they only interact with current work)
- Session data is tied to the current academic block

---

## 👨‍🏫 Supervisor View

Supervisors can:
- **Default view**: Current block (automatically detected)
- **Historical view**: Select any past block to review previous submissions
- **Future view**: See upcoming blocks (no data yet)
- **Filter projects**: All project data filters by selected block

---

## 🔮 Future Enhancements

### Potential Features:
1. **Multi-year history**: Add blocks for 2024, 2023, etc.
2. **Progress tracking**: Compare student progress across blocks
3. **Analytics**: Block-by-block performance metrics
4. **Notifications**: Alert supervisors when a new block starts
5. **Block transitions**: Automatic rollover when blocks change

---

## 📝 Usage Examples

### Get Current Block
```typescript
import { getCurrentBlock } from '../constants/academicCalendar';

const block = getCurrentBlock();
console.log(block.displayName); 
// Output: "Semester 1 Block 1 (February—March)"
```

### Get All Blocks for a Year
```typescript
import { getBlocksByYear } from '../constants/academicCalendar';

const blocks2026 = getBlocksByYear(2026);
// Returns all 10 blocks for 2026
```

### Check Block Status
```typescript
import { getBlockStatus } from '../constants/academicCalendar';

const status = getBlockStatus(block);
// Returns: 'current', 'past', or 'upcoming'
```

---

## 🌟 Benefits

### For Supervisors:
- ✅ **Automatic** current block detection
- ✅ **Easy access** to historical data
- ✅ **Clear visualization** of block timelines
- ✅ **Organized** by semester and year

### For Students:
- ✅ Always see **relevant sessions** for current block
- ✅ Clear understanding of **academic timeline**
- ✅ No confusion about which sessions to complete

### For Administrators:
- ✅ **Centralized** calendar management
- ✅ Easy to **add new years**
- ✅ **Consistent** date handling across the system

---

## 🚀 Implementation Status

- ✅ Academic calendar defined for 2025 & 2026
- ✅ Current block auto-detection implemented
- ✅ Supervisor dashboard with block filtering
- ✅ Block status indicators (current/past/upcoming)
- ✅ Year and semester navigation
- ✅ Dropdown UI with visual block selection
- ⏳ Integration with project/session data (next step)
- ⏳ Student dashboard block integration (next step)

---

**Last Updated:** January 9, 2026  
**Version:** 1.0.0
