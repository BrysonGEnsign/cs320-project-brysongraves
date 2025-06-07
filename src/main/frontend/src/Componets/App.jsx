import { useEffect, useState } from "react";
import { API_URL } from "../config.jsx";
import './App.css';
// This is the home page landing.

function App() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchMessage = async () => {
            const response = await fetch(`${API_URL}/hello/personalized`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ first: '', last: 'Valued Customer' })
            });

            const text = await response.text();
            setMessage(text);
        };

        fetchMessage();
    }, []);

    return (
        <div className="page">
            <h1 className="page-title">✨ Star Album</h1>
            <h2>Welcome to the Star party!</h2>
            <p>{message}</p>
        </div>
    );
}

export default App;
