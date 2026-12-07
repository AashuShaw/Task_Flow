# Manual integration checklist
Use Postman with base http://localhost:5000/api. Register two unique accounts A and B with passwords of at least six characters. Save each returned token separately. Use Bearer authentication for protected endpoints.

1. Register A (201), duplicate email (400), login A (200), wrong password (401), GET /auth/me (200). Verify no password in responses and bcrypt hash in database.
2. GET /projects without token (401), invalid token (401). Create project (201), list (200), edit (200). Save project._id.
3. POST /projects/:id/tasks with title, status todo, priority high and dueDate 2020-01-01 (201). Save task._id. Create another task with different status/priority. GET list and query status, priority, search individually and combined. Search for literal regex characters. Invalid enum, date, ID and blank title should return 400.
4. PUT /tasks/:id to edit title and other fields (200); PATCH /tasks/:id/status with {"status":"done"} (200). Verify dashboard totals and status counts; completed past-due task must not count as overdue.
5. With B token, list projects and dashboard (no A data); attempt GET/POST A project tasks, PUT/DELETE A project, PUT/PATCH/DELETE A task (404). Confirm A data unchanged.
6. Delete a task (200). Delete project (200), check deletedTasks count, confirm remaining task IDs no longer accessible and MongoDB has no associated tasks.
7. Browser: register, login, reload, logout, navigate directly to protected URL. Create/edit/delete projects and tasks, filter, search, change status, inspect dashboard. Stop API to check error states. Test empty account.
8. Chrome DevTools device mode 375px: check all pages, modal scrolling, keyboard focus and no horizontal overflow. Run `document.documentElement.scrollWidth > innerWidth` (expected false).
9. Run `npm run build` in client; verify no errors. Record actual results here before submission.

## Packaging verification
Backend JavaScript syntax checked with Node. npm installation attempted but registry DNS unavailable in packaging environment. Frontend build, live MongoDB/API tests and browser tests not executed. No lockfiles generated; npm install creates them locally.
