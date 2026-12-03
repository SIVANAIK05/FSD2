
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false
}));

// Home route
app.get('/', (req, res) => {
    res.send(`
        <h1>Express Session Management</h1>
        <a href="/set-cookie">Set Cookie</a><br>
        <a href="/get-cookie">Get Cookie</a><br>
        <a href="/login">Login</a><br>
        <a href="/profile">Profile</a><br>
        <a href="/logout">Logout</a>
    `);
});

// Set cookie
app.get('/set-cookie', (req, res) => {
    res.cookie('username', 'Siva');
    res.send('Cookie has been set!');
});

// Read cookie
app.get('/get-cookie', (req, res) => {
    const username = req.cookies.username;
    res.send(`Cookie username: ${username || 'Not found'}`);
});

// Login and create session
app.get('/login', (req, res) => {
    req.session.username = 'Siva';
    res.send('Login successful! Session created.');
});

// Access session
app.get('/profile', (req, res) => {
    if (req.session.username) {
        res.send(`Welcome ${req.session.username}!`);
    } else {
        res.send('Please login first.');
    }
});

// Destroy session
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send('Unable to logout.');
        }
        res.send('Logged out successfully!');
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
