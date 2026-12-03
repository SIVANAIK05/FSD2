
function Student({ name, course, count }) {
    return (
        <div>
            <h2>Student Component</h2>
            <p>Name: {name}</p>
            <p>Course: {course}</p>
            <p>Counter Value: {count}</p>
        </div>
    );
}

export default Student;
