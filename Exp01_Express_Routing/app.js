
const express = require('express');
const app = express();

const PORT = 3000;

// Home route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to Express Routing</h1>');
});

// Route parameter
app.get('/students/:id', (req, res) => {
    res.send(`Student ID: ${req.params.id}`);
});

// Query parameter
app.get('/search', (req, res) => {
    res.send(`Searching for: ${req.query.name}`);
});

// URL building
app.get('/build-url/:name', (req, res) => {
    const url = `/search?name=${encodeURIComponent(req.params.name)}`;
    res.send(`Generated URL: ${url}`);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
