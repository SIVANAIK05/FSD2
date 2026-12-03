
function App() {
    const studentName = "Siva Naik";
    const course = "Computer Science and Engineering";
    const college = "VVIT";

    return (
        <div>
            <h1>React JSX Demonstration</h1>

            <h2>Student Information</h2>

            <p>Name: {studentName}</p>
            <p>Course: {course}</p>
            <p>College: {college}</p>

            <h2>JSX Expressions</h2>
            <p>10 + 20 = {10 + 20}</p>

            <h2>JSX List Rendering</h2>
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>ReactJS</li>
            </ul>
        </div>
    );
}

export default App;
