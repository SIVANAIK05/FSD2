
import { useState } from 'react';
import Student from './Student';

function App() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ textAlign: 'center', padding: '30px' }}>
            <h1>React Props and State</h1>

            <Student
                name="Siva Naik"
                course="Computer Science"
                college="VVIT"
            />

            <hr />

            <h2>Counter using State</h2>
            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}

export default App;
