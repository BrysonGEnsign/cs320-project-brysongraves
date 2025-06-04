import { useEffect, useState } from "react";
import { API_URL } from "../config.jsx";
import './App.css';
import { Amplify } from 'aws-amplify';

import config from '../aws-config';

Amplify.configure({
    Auth: {
        region: config.region,
        userPoolId: config.userPoolId,
        userPoolWebClientId: config.userPoolWebClientId,
        identityPoolId: config.identityPoolId,
        oauth: {}
    },
    Storage: {
        S3: {
            bucket: config.storage.bucket,
            region: config.storage.region
        }
    },
    API: {
        endpoints: config.API.endpoints
    }
});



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
