const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const app = express();
app.use(express.urlencoded({ extended: true }));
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

// Failed login attempts track karne ke liye (Intrusion Detection)
const failedAttempts = {};

app.get('/', (req, res) => {
res.send('<h1>Login</h1><form method="POST" action="/login"><input name="username" placeholder="Username"/><br><br><input name="password" type="password" placeholder="Password"/><br><br><button>Login</button></form><br><a href="/signup">Sign Up</a>');
});

app.post('/login', (req, res) => {
  const u = req.body.username;
  const ip = req.ip;

  if (!failedAttempts[ip]) failedAttempts[ip] = 0;

  // Yahan hum abhi koi real password check nahi kar rahe (aap ki app mein password field hi nahi hai)
  // Lekin agar aage password add karein, to fail hone par yeh counter badhega:
  // failedAttempts[ip]++;

  if (failedAttempts[ip] >= 5) {
    console.log(`ALERT: IP ${ip} has ${failedAttempts[ip]} failed login attempts!`);
    return res.status(429).send('<h2>Too many failed attempts. Try again later.</h2>');
  }

  res.send('<h2>Logged in as: ' + u + '</h2><a href="/">Back</a>');
});

app.get('/signup', (req, res) => {
res.send('<h1>Sign Up</h1><form method="POST" action="/signup"><input name="name" placeholder="Name"/><br><br><input name="email" placeholder="Email"/><br><br><input name="password" type="password" placeholder="Password"/><br><br><button>Register</button></form>');
});

app.post('/signup', (req, res) => {
const n = req.body.name;
res.send('<h2>Welcome ' + n + '!</h2><a href="/">Login</a>');
});

app.listen(3000, function(){ console.log('Running on http://localhost:3000'); });