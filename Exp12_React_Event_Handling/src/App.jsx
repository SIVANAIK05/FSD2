
import { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState('');

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div style={{
            textAlign: 'center',
            marginTop: '50px',
            fontFamily: 'Arial'
        }}>
            <h1>Dynamic Screen Updates</h1>

            <h2>Counter: {count}</h2>

            <button onClick={increment}>Increment</button>
            {' '}
            <button onClick={decrement}>Decrement</button>
            {' '}
            <button onClick={reset}>Reset</button>

            <hr />

            <h2>Dynamic Text Update</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <h3>Welcome, {name || 'Guest'}!</h3>
        </div>
    );
}

export default App;
