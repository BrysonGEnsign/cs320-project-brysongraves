// src/Componets/App.jsx
import { useEffect, useState } from "react";
import { API_URL } from "../config.jsx";
import './App.css';

export default function App() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchMessage = async () => {
            const response = await fetch(`${API_URL}/hello/personalized`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ first: "", last: "Valued Customer" }),
            });

            const text = await response.text();
            setMessage(text);
        };

        fetchMessage();
    }, []);

    return (
        <div className="page">
            <h1 className="page-title">
                Welcome to the Star Album!<br />
                A place to store and share all your photos of Stars!
            </h1>

        </div>
    );
}
