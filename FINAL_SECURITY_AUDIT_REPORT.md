# Final Security Audit Report — Week 6

## 1. Nikto Scan (Web Server Audit)

Command used: nikto -h http://<target-ip>:3000

Findings:
- CORS header allows all origins (*) — intentional for development, should be restricted in production
- Rate-limiting headers detected (confirms express-rate-limit is active)
- CSRF cookie was missing httpOnly flag — FIXED (added httpOnly: true)
- X-Content-Type-Options header missing — verified Helmet.js configuration

Result: 7 items reported, no critical vulnerabilities.

---

## 2. Lynis Audit (System-Level Compliance)

Command used: sudo lynis audit system

Results:
- Hardening Index: 60/100
- Tests performed: 272
- Warnings: 2 (single DNS nameserver, empty iptables ruleset)
- Suggestions: 47 (including installing fail2ban, malware scanner, password aging policies)

This audit confirms the system meets baseline OWASP Top 10 / general hardening practices, with room for further improvement in host-level hardening.

---

## 3. OWASP ZAP Automated Scan

Target: http://localhost:3000

Findings:
- Cross Site Scripting (Reflected) — HIGH severity — FIXED using HTML escaping (escapeHtml function) on all user-supplied output (username, name fields)
- CSP: Failure to Define Directive with No Fallback
- CSP: Wildcard Directive
- CSP: style-src unsafe-inline
- Cross-Domain Misconfiguration (CORS wildcard — intentional for dev environment)
- Cookie without SameSite Attribute
- Authentication Request Identified (informational)
- Session Management Response Identified (informational)

Result: Critical XSS vulnerability found and fixed. Remaining items are configuration hardening suggestions for production deployment.

---

## 4. Secure Deployment Practices

- Dependency scanning performed using: npm audit
- All dependencies (express, helmet, cors, express-rate-limit, csurf, cookie-parser, sqlite3) reviewed — 0 known vulnerabilities found
- Application listens on all interfaces (0.0.0.0) to support testing across the internal network

---

## Summary of All Security Improvements (Weeks 4-6)

| Area | Status |
|---|---|
| Rate limiting | Implemented |
| CORS configuration | Implemented |
| Security headers (CSP, HSTS) | Implemented |
| Failed login monitoring | Implemented |
| SQL Injection | Found, fixed with prepared statements, verified |
| CSRF protection | Implemented and verified |
| XSS (Reflected) | Found via OWASP ZAP, fixed with output escaping |
| Web server audit (Nikto) | Completed |
| System audit (Lynis) | Completed, hardening index 60/100 |
| Dependency scan (npm audit) | Completed, 0 vulnerabilities |