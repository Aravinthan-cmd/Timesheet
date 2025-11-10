<<<<<<< HEAD
### Authentication
- Secure login system with email/password
- Role-based access control (Admin and Employee roles)
- Session persistence using localStorage

### Employee Features

#### Dashboard
- **Welcome message** with personalized greeting
- **KPI Cards:**
  - Total hours worked this week
  - Total hours worked this month
  - Number of pending timesheets
  - Number of approved timesheets
- **Day-wise Hours Chart:** Visual bar chart showing hours worked over the last 7 days
- **Project-wise Hours Chart:** Visual bar chart showing time distribution across projects
- **Recent Timesheets Table:** Quick view of the 5 most recent timesheet entries

#### Timesheet Management
- **Add New Entries:** Form to log daily work with:
  - Date picker
  - Project selection
  - Hours worked (0.5 to 24 hours)
  - Task description
- **View All Entries:** Complete table of all timesheet entries with status indicators
- **Edit Entries:** Modify pending timesheet entries
- **Delete Entries:** Remove pending timesheet entries
- **Status Tracking:** Visual indicators for Pending, Approved, and Rejected entries

### Admin Features

#### Dashboard
- **Overview KPI Cards:**
  - Total hours logged by all employees
  - Number of pending approvals
  - Number of approved entries
  - Total employee count
- **Filters:**
  - Filter by Employee
  - Filter by Project
- **Pending Approvals Table:** Dedicated view of all entries awaiting approval with quick action buttons
- **All Entries Table:** Complete view of all timesheet entries with status indicators

#### Approval Workflow
- **Approve Entries:** One-click approval of timesheet entries
- **Reject Entries:** One-click rejection of timesheet entries
- **Real-time Updates:** Status changes reflect immediately across the application

## Technology Stack

- **Frontend Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State Management:** React Context API
- **Data Persistence:** localStorage (demo purposes)
- **Build Tool:** Vite

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Demo Credentials

### Admin Account
- **Email:** admin@company.com
- **Password:** password123

### Employee Accounts
- **Employee 1:**
  - Email: john.doe@company.com
  - Password: password123

- **Employee 2:**
  - Email: jane.smith@company.com
  - Password: password123

## Project Structure

```
src/
├── components/
│   ├── LoginPage.tsx          # Authentication page
│   ├── Layout.tsx             # Main layout wrapper with navigation
│   ├── EmployeeDashboard.tsx  # Employee dashboard with charts
│   ├── AdminDashboard.tsx     # Admin dashboard with tables
│   └── TimesheetManagement.tsx # Timesheet CRUD operations
├── context/
│   ├── AuthContext.tsx        # Authentication state management
│   └── TimesheetContext.tsx   # Timesheet data management
├── data/
│   └── mockData.ts            # Sample seed data
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx                    # Main application component
└── main.tsx                   # Application entry point
```

## Key Features Explained

### State Management
The application uses React Context API for global state management:
- **AuthContext:** Manages user authentication and session
- **TimesheetContext:** Manages timesheet CRUD operations and data synchronization

### Data Persistence
For demo purposes, the application uses localStorage to persist:
- User session (current logged-in user)
- Timesheet entries (all CRUD operations are saved)

### Real-time Updates
When an admin approves or rejects a timesheet:
1. The status is immediately updated in the TimesheetContext
2. The change is persisted to localStorage
3. All components consuming the data automatically re-render
4. Employee views instantly reflect the new status

### Responsive Design
The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile devices

## Usage Guide

### For Employees

1. **Log In:** Use your employee credentials to access the system
2. **View Dashboard:** See your work summary with charts and KPIs
3. **Add Timesheet:**
   - Click "My Timesheets" in the navigation
   - Click "Add Entry" button
   - Fill in the form with date, project, hours, and description
   - Submit the form
4. **Edit Timesheet:** Click the edit icon on any pending entry
5. **Delete Timesheet:** Click the delete icon on any pending entry

### For Administrators

1. **Log In:** Use admin credentials to access the system
2. **View Overview:** See aggregated statistics across all employees
3. **Filter Data:** Use employee and project filters to focus on specific entries
4. **Review Pending:** Check the "Pending Approvals" table for entries needing approval
5. **Approve/Reject:**
   - Click "Approve" to accept an entry
   - Click "Reject" to decline an entry
6. **Monitor All Entries:** Use the "All Timesheet Entries" table to see complete history

## Security Features

- Password-based authentication
- Role-based access control
- Protected routes (users must be logged in)
- Employees can only view and edit their own timesheets
- Only pending entries can be edited by employees
- Admins have full visibility and approval rights

## Sample Data

The application comes pre-loaded with sample data including:
- 1 Admin user
- 2 Employee users
- 4 Projects (Website Redesign, Mobile App Development, API Integration, Database Optimization)
- 12 Timesheet entries with various statuses





=======
# Time-management-Task
>>>>>>> 63e687cf3c4e93cd3ebc4fd46bfebebdc195b7f9
