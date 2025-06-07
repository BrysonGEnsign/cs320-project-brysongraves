// src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './AppRouter.jsx';  // new file
import './index.css';

Amplify.configure(awsExports);

const root = createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <AppRouter />
    </BrowserRouter>
);