# Demo User Credentials

This document contains all the demo user credentials for testing the Victoria University Final Year Project Management System.

## 🎓 Student Account

**Name:** Ali Rezaei  
**Role:** Student  
**Student ID:** `s4400123`  
**Password:** `student123`  
**Email:** ali.rezaei@student.vu.edu.au  

**Access:**
- Student Dashboard
- AI-Driven Energy Optimisation System project
- 11 project sessions with submission history
- AI feedback and supervisor feedback viewing
- Session activities: Planning, Progress Update, Report

---

## 👨‍🏫 Supervisor Account

**Name:** Dr. Jane Smith  
**Role:** Supervisor  
**Staff ID:** `e9412301`  
**Password:** `supervisor123`  
**Email:** jane.smith@vu.edu.au  
**Department:** Computer Science  

**Access:**
- Supervisor Dashboard
- Multiple project oversight
- Student submission review
- Activity-level feedback management
- Session management for all assigned projects
- View all students functionality
- Complete student history viewing

---

## 🔐 Administrator Account

**Name:** System Administrator  
**Role:** Admin  
**Admin ID:** `admin`  
**Password:** `admin123`  
**Email:** admin@vu.edu.au  

**Access:**
- Admin Dashboard with system overview
- Upload Projects & Teams (Excel import)
- Create User (individual student/supervisor)
- Bulk Upload Users (Excel import)
- LLM Configuration (AWS Bedrock, OpenAI, Azure)
- LLM Usage & Cost Monitoring
- Edit LLM Prompts (version control)

---

## 🚀 Quick Start

1. Start from the **Landing Page**
2. Click **"Get Started"** or **"Log In"**
3. Select your desired **role** (Student/Supervisor/Administrator)
4. Enter the credentials from above
5. Click **"Log In"**

---

## 📋 Feature Access by Role

### Student Features
- ✅ View project details
- ✅ Submit session activities (Planning, Progress, Report)
- ✅ View AI feedback
- ✅ View supervisor feedback
- ✅ Resubmit based on feedback (up to 3 rounds)
- ✅ View session history
- ✅ Track session status (Not Started, In Progress, Completed)

### Supervisor Features
- ✅ View all assigned projects
- ✅ Review student submissions
- ✅ Provide supervisor feedback
- ✅ View AI-generated feedback
- ✅ Manage sessions for projects
- ✅ View all students across projects
- ✅ Access complete student submission history

### Administrator Features
- ✅ System overview and statistics
- ✅ Project assignment management via Excel
- ✅ User creation (individual)
- ✅ Bulk user import via Excel
- ✅ LLM model configuration (Claude, GPT-4, etc.)
- ✅ LLM usage monitoring and cost tracking
- ✅ Prompt template editing and versioning
- ✅ Recent activity tracking

---

## 💡 Testing Tips

### For Students:
- Login as **Ali Rezaei** (s4400123)
- Explore Session 1 (completed with multiple submission rounds)
- Try submitting to Session 2 activities
- View your submission history

### For Supervisors:
- Login as **Dr. Jane Smith** (e9412301)
- Click on any project to view details
- Navigate to "View All Students"
- Select a student and click "View History" to see expanded submissions

### For Administrators:
- Login as **admin**
- Explore the 6 admin sections
- Try the LLM Configuration page
- Check the monitoring dashboard for usage stats

---

## 🔄 Password Reset

In a production environment, users would be able to reset their passwords via email. For this demo, the passwords are fixed and do not require reset.

---

## 📊 Mock Data Summary

- **Total Users:** 156 (students and supervisors)
- **Active Projects:** 42
- **LLM API Calls (30d):** 3,847
- **LLM Cost (30d):** $284.50
- **Project Sessions:** 11 per project
- **Max Revision Rounds:** 3 per activity

---

## 🎯 System Architecture

**Frontend:** React + TypeScript + Tailwind CSS  
**State Management:** React Hooks (useState)  
**Mock Data:** Hardcoded for demonstration  
**Production Requirements:** Backend API, Database (Supabase recommended), Authentication, File Storage

---

**Last Updated:** January 7, 2025  
**Version:** 2.0.0 - Complete Admin System