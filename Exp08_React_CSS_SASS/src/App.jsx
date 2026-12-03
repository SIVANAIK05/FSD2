
import './App.scss';

function App() {
    const students = [
        { id: 1, name: 'Siva Naik', course: 'CSE' },
        { id: 2, name: 'Rahul', course: 'ECE' },
        { id: 3, name: 'Arjun', course: 'IT' }
    ];

    return (
        <div className="container">
            <h1>Student Information</h1>

            <div className="student-list">
                {students.map((student) => (
                    <div className="student-card" key={student.id}>
                        <h2>{student.name}</h2>
                        <p>Course: {student.course}</p>
                        <p>ID: {student.id}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
