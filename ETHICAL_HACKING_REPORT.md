# Ethical Hacking Report — Week 5

## 1. SQL Injection

**Vulnerability Found:**
Login form's username field was vulnerable to SQL Injection due to unsafe string concatenation in the SQL query.

**Proof of Concept:**
Payload used: admin' OR '1'='1
Result: Login succeeded without a valid password, bypassing authentication.

**Tool Confirmation:**
SQLMap confirmed the vulnerability:

Parameter: username (POST)
Type: boolean-based blind
Payload: username=admin' AND 8860=8860 AND 'pefE'='pefE&password=1234
Back-end DBMS: SQLite

**Fix Applied:**
Replaced string concatenation with parameterized (prepared) statements:

const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
db.all(query, [u, p], callback);

**Verification:** Re-tested the same payload after the fix — login correctly failed with "Invalid username or password."

---

## 2. CSRF (Cross-Site Request Forgery)

**Protection Implemented:**
Added csurf middleware with cookie-based tokens on all state-changing routes (/login, /signup).

**Test Performed:**
Sent a POST request to /login without a valid _csrf token using curl:

curl -X POST http://<target-ip>:3000/login -d "username=admin&password=1234"

**Result:**

ForbiddenError: invalid csrf token

Request was correctly rejected, confirming CSRF protection is active.

---

## Summary
| Vulnerability | Status |
|---|---|
| SQL Injection | Found -> Fixed -> Verified |
| CSRF | Protected -> Tested -> Verified |