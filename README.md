# Cybersecurity Internship — Week 4

## Project Overview
Simple Node.js + Express application with login/signup functionality, enhanced with security features as part of Week 4 tasks.

## Security Features Implemented

### 1. Security Headers (Helmet.js)
- Content-Security-Policy (CSP) to prevent script injection attacks
- Strict-Transport-Security (HSTS) to enforce HTTPS
- Additional protective headers (X-Content-Type-Options, Referrer-Policy, etc.)

### 2. Rate Limiting
- Implemented using express-rate-limit
- Limits each IP to 100 requests per 15-minute window to prevent brute-force attacks

### 3. CORS Configuration
- Configured using the cors package to control cross-origin access

### 4. Basic Intrusion Monitoring
- Failed login attempt tracking per IP address (logged to console)

## How to Run
1. Run: npm install
2. Run: node app.js
3. Then open http://localhost:3000 in your browser.

## Tools/Packages Used
- express
- helmet
- express-rate-limit
- cors