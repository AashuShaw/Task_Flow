# TaskFlow
MERN project and task tracker for HSR Hi-Tech Solutions internship assignment. React 18, Vite, Tailwind, Axios, Context, Recharts, Express, MongoDB, Mongoose, bcrypt and JWT.

## Setup (Windows / VS Code)
Install Node.js 20+ (22 recommended), npm and Git. Extract the ZIP and open the taskflow folder in VS Code. In terminal 1 (PowerShell):

```powershell
cd server
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Edit `server/.env`: replace JWT_SECRET with the generated value and MONGO_URI with your own Atlas connection string including database name `taskflow` (or use local MongoDB if running). For Atlas, create a database user and allow your current IP in Network Access. Never commit credentials. Then run `npm run dev`.

In a second terminal from the project root:
```powershell
cd client
npm install
Copy-Item .env.example .env
npm run dev
```
Open http://localhost:5173. Backend: http://localhost:5000. Register a new account. For a production build run `npm run build` in client. If using preview, change CLIENT_URL to the preview origin and restart the backend.

## Environment
| Variable | Location | Purpose |
|---|---|---|
| PORT | server | API port (5000) |
| MONGO_URI | server | MongoDB connection |
| JWT_SECRET | server | Random signing secret |
| JWT_EXPIRES_IN | server | Token lifetime (7d) |
| CLIENT_URL | server | Allowed browser origin |
| VITE_API_URL | client | API base URL including /api |

## Architecture
React pages and Context call Axios; Express routes validate inputs and authenticate JWTs before controllers query Mongoose models. User owns projects and tasks; each task references a project. Passwords are hashed on save. Ownership comes from verified token, never request body.

## API
Base: `/api`. All endpoints except register/login require `Authorization: Bearer TOKEN`.

| Method | Path | Body / purpose |
|---|---|---|
| POST | /auth/register | name, email, password |
| POST | /auth/login | email, password |
| GET | /auth/me | current user |
| GET | /projects | list owned projects |
| POST | /projects | title, description |
| PUT | /projects/:id | title, description |
| DELETE | /projects/:id | delete project and tasks |
| GET | /projects/:id/tasks | project and filtered tasks |
| POST | /projects/:id/tasks | task fields |
| PUT | /tasks/:id | task fields |
| PATCH | /tasks/:id/status | status only |
| DELETE | /tasks/:id | delete task |
| GET | /dashboard/stats | totalProjects, totalTasks, tasksByStatus, overdueTasks |

Task example: `{"title":"Design UI","description":"Create layout","status":"todo","priority":"high","dueDate":"2026-12-15"}`. Due date may be null. Status: todo, in-progress, done. Priority: low, medium, high. Filter: `?status=todo&priority=high&search=design`. Dashboard status counts use those same status keys. Overdue means unfinished with due date before today's UTC midnight. Responses: 200 success, 201 created, 400 invalid input, 401 invalid authentication, 404 missing or unowned resource, 500 server error.

## Features and limitations
Core features supplied: registration/login/logout, protected routes, project/task CRUD, ownership, cascade deletion, backend search and filters, quick status update, dashboard chart and progress, loading/error/empty states, responsive layout. Runtime verification pending. Optional admin UI, deployment, pagination, Kanban, automated API suite and Docker not implemented. Cascade deletion uses separate operations, not an atomic transaction. JWT localStorage is vulnerable to XSS; logout does not revoke tokens. UTC date convention may differ from local calendar. No rate limiting. Known runtime bugs: not yet assessed.

## Testing and screenshots
See TESTING.md. Capture actual screenshots in screenshots/ as login.png, register.png, projects.png, tasks.png, dashboard.png and mobile.png; then add Markdown image links here. No fabricated screenshots are included.

## AI & Resources Used
ChatGPT generated the consolidated source, architecture, styling, documentation and test guidance. One example of an AI-generated implementation choice reviewed during packaging: task search escapes regex metacharacters to treat user input literally. The candidate must document an actual correction or change they personally made and verified before submission. List any additional resources actually consulted here. Do not claim unperformed tests.

## Submission
Add your actual GitHub and 3–5 minute demo video links. Review the assignment deadline. Preserve genuine development commits; do not fabricate history. See SUBMISSION.md.
