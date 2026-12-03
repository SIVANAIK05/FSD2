
import { useState } from 'react';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <h1>React Conditional Rendering</h1>

            {isLoggedIn ? (
                <div>
                    <h2>Welcome, Siva!</h2>
                    <p>You are successfully logged in.</p>
                    <button onClick={() => setIsLoggedIn(false)}>
                        Logout
                    </button>
                </div>
            ) : (
                <div>
                    <h2>Please Login</h2>
                    <p>You are currently logged out.</p>
                    <button onClick={() => setIsLoggedIn(true)}>
                        Login
                    </button>
                </div>
            )}
        </div>
    );
}

export default App;
