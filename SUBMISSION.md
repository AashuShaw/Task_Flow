# Submission and viva
Record a 3–5 minute demo: 0:00 intro and stack; 0:25 login/register; 0:55 projects; 1:30 tasks, filters and status; 2:25 dashboard; 3:00 explain ownership middleware/controller; 3:50 mobile view; 4:15 conclusion. Show only verified functionality. Add actual screenshots and demo link to README.

Check `git status`, `git ls-files "*env*"`, `git diff --cached` and `git log --oneline`. Never commit real .env files. Use meaningful commits for actual work; the assignment asks for at least eight. Final commit example: `git commit -m "docs: finalize TaskFlow documentation and testing"`. Push to an accessible GitHub repository.

Email info@hsrsolutions.co.in, subject: MERN Intern Assignment – Aashu Shaw. Include GitHub and demo video links; verify both in incognito.

## Viva prompts
- Login flow: validate, lookup user, bcrypt.compare, sign JWT, store token, protected dashboard, Axios Bearer header.
- Expired JWT: jwt.verify throws, middleware returns 401, interceptor clears authentication.
- Ownership: taskController ownedTask query uses both ID and req.user._id; project query likewise.
- Cascade: deleteMany by project and owner, then delete project; not atomic.
- Context: shared auth state without prop drilling. Protected route uses Navigate.
- ProjectDetail useEffect: id, filters, revision; abort obsolete requests and debounce search.
- PUT edits task fields; PATCH changes only status.
- bcrypt: one-way salted password hashing; JWT signed, not encrypted.
- Index: compound owner/project/status/priority; arbitrary substring regex may still scan.
- Dashboard: countDocuments plus $match and $group; owner is ObjectId; UTC overdue boundary.
- localStorage vs HttpOnly cookie: XSS exposure vs cookie/CSRF considerations.
- Scale: pagination, indexes, monitoring, rate limiting, production auth.
- Tags exercise: add array to schema, validate, whitelist in controller, add form input and render.
- AI correction and hardest bug: explain a real example from your own work, not an invented one.
