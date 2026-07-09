const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run("CREATE TABLE users (username TEXT, password TEXT)");
  db.run("INSERT INTO users (username, password) VALUES ('admin', '1234')");
  db.run("INSERT INTO users (username, password) VALUES ('mahad', 'password123')");
});

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const csrf = require('csurf');
const cookieParser = require('cookie-parser');
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Security headers
app.use(helmet());
app.use(helmet.hsts({ maxAge: 31536000, includeSubDomains: true }));

// CORS
app.use(cors({
  origin: "*",
  methods: ["GET", "POST"]
}));

// Rate limiting - brute-force attacks se bachne ke liye
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later."
});
app.use(limiter);

// CSRF protection setup
const csrfProtection = csrf({ cookie: { httpOnly: true } });

// Failed login attempts track karne ke liye (Intrusion Detection)
const failedAttempts = {};

app.get('/', csrfProtection, (req, res) => {
  res.send('<h1>Login</h1><form method="POST" action="/login"><input type="hidden" name="_csrf" value="' + req.csrfToken() + '"><input name="username" placeholder="Username"/><br><input name="password" type="password" placeholder="Password"/><br><br><button>Login</button></form><br><a href="/signup">Sign Up</a>');
});

app.post('/login', csrfProtection, (req, res) => {
  const u = req.body.username;
  const p = req.body.password;

  const query = `SELECT * FROM users WHERE username = ? AND password = ?`;

  db.all(query, [u, p], (err, rows) => {
    if (err) {
      return res.send('<h2>Error: ' + err.message + '</h2>');
    }
    if (rows.length > 0) {
      res.send('<h2>Logged in as: ' + escapeHtml(u) + '</h2><a href="/">Back</a>');
    } else {
      res.send('<h2>Invalid username or password</h2><a href="/">Back</a>');
    }
  });
});

app.get('/signup', csrfProtection, (req, res) => {
  res.send('<h1>Sign Up</h1><form method="POST" action="/signup"><input type="hidden" name="_csrf" value="' + req.csrfToken() + '"><input name="name" placeholder="Name"/><br><input name="email" placeholder="Email"/><br><input name="password" type="password" placeholder="Password"/><br><br><button>Register</button></form>');
});

app.post('/signup', csrfProtection, (req, res) => {
  const n = req.body.name;
  res.send('<h2>Welcome ' + escapeHtml(n) + '!</h2><a href="/">Login</a>');
});

app.listen(3000, '0.0.0.0', function(){ console.log('Running on http://localhost:3000') });