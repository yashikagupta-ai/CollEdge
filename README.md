# TaskFlow — MERN Stack Task Tracker

TaskFlow is a premium, high-fidelity MERN stack web application built to create, read, update, and delete tasks dynamically. It implements interactive features such as status/priority analytics, search-input debouncing, multi-criteria filtering, sorting, custom light/dark styling, and feedback notifications.
LIVE LINK-> https://coll-edge-bye3.vercel.app

## Project Structure

```
coll-edge/
├── backend/                  # Node.js/Express REST API
│   ├── config/               # Database configurations
│   ├── models/               # Mongoose schemas & data validation
│   ├── routes/               # API routes (CRUD + search/filter/sort)
│   ├── server.js             # Entry point
│   └── .env                  # Environment configurations
└── frontend/                 # React.js SPA (Vite)
    ├── src/
    │   ├── components/       # Reusable UI (Dashboard, TaskForm, TaskList, TaskItem, Toast)
    │   ├── utils/            # API integration calls
    │   ├── App.jsx           # Main state manager
    │   └── index.css         # Theme design variables and CSS layout system
    └── index.html            # Entry point & SEO headers
```

## Setup & Running the Application

Ensure you have **Node.js** and a local **MongoDB** server running (port 27017).

### 1. Launch the Backend Server
```bash
cd backend
npm install
npm run dev
```
*The REST API will boot up on [http://localhost:5000](http://localhost:5000).*

### 2. Launch the Frontend React Client
```bash
cd frontend
npm install
npm run dev
```
*The client dev environment will launch on [http://localhost:5173](http://localhost:5173).*

---

## Technical Features Implemented

1. **REST APIs (Backend)**: Uses clean controllers for managing MongoDB data, validating task fields, and querying tasks with search strings, priority, category, or status parameters.
2. **MongoDB Integration**: Schema validation requires task title length to be $\ge 3$ characters and ensures priority, category, and status conform to strict enums.
3. **Advanced Filtering & Sorting (Frontend/Backend)**: Users can filter by status, priority, and category, and sort by date created, due date, or title.
4. **Dynamic Updates**: Uses React's standard hook mechanisms (`useState`, `useEffect`, `useCallback`) to query API updates and modify state dynamically without any page reloads.
5. **Debounced Search**: Employs a 400ms debounce buffer on text searches to avoid spamming database API queries.
6. **Toast System**: Interactive toast alerts display slide-in notification messages when tasks are created, updated, or deleted.
7. **Overdue Indicators**: The application automatically tracks due dates and tags incomplete tasks with red "Overdue" badges if their deadline has passed.
8. **Theme Customization**: Contains a theme toggler that persists light or dark preference in `localStorage`.
