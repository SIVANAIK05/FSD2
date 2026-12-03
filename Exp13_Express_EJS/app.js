
const express = require('express');
const app = express();

const PORT = 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Student data
const students = [
    { id: 1, name: 'Siva Naik', course: 'CSE' },
    { id: 2, name: 'Rahul', course: 'ECE' },
    { id: 3, name: 'Arjun', course: 'IT' }
];

// Display student data
app.get('/', (req, res) => {
    res.render('students', {
        title: 'Student Information',
        students: students
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
