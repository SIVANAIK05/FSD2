
import { useState } from 'react';
import Student from './Student';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ textAlign: 'center', padding: '30px' }}>
            <h1>Sharing Data Between Components</h1>

            <Student
                name="Siva Naik"
                course="Computer Science"
                count={count}
            />

            <h2>Parent Component</h2>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}

export default App;
