
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

let students = [
    { id: 1, name: 'Siva', course: 'CSE' },
    { id: 2, name: 'Rahul', course: 'ECE' }
];

// READ students
app.get('/api/students', (req, res) => {
    res.json(students);
});

// CREATE student
app.post('/api/students', (req, res) => {
    const student = {
        id: Date.now(),
        name: req.body.name,
        course: req.body.course
    };

    students.push(student);
    res.status(201).json(student);
});

// UPDATE student
app.put('/api/students/:id', (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json(student);
});

// DELETE student
app.delete('/api/students/:id', (req, res) => {
    students = students.filter(
        s => s.id !== Number(req.params.id)
    );

    res.json({ message: 'Student deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
