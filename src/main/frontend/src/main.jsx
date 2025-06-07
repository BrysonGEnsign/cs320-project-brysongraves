// src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './AppRouter.jsx';  // new file
import './index.css';
import {Amplify} from "aws-amplify";
import awsExports from "./aws-exports.js";
import {BrowserRouter} from "react-router-dom";
import config from './amplifyconfiguration.json';

Amplify.configure(config);
createRoot(document.getElementById('root')).render(<AppRouter />);
