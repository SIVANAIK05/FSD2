
const express = require('express');
const app = express();

const PORT = 3000;

// Middleware to process form data
app.use(express.urlencoded({ extended: true }));

// Display form
app.get('/', (req, res) => {
    res.send(`
        <h1>Student Registration Form</h1>

        <form action="/submit" method="POST">
            <label>Name:</label>
            <input type="text" name="name" required>
            <br><br>

            <label>Email:</label>
            <input type="email" name="email" required>
            <br><br>

            <label>Course:</label>
            <input type="text" name="course" required>
            <br><br>

            <button type="submit">Submit</button>
        </form>
    `);
});

// Process submitted form
app.post('/submit', (req, res) => {
    const { name, email, course } = req.body;

    res.send(`
        <h1>Form Submitted Successfully!</h1>
        <h2>Student Details</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
        <a href="/">Go Back</a>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
