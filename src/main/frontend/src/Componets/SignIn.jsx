// src/main/frontend/src/components/SignIn.jsx
import '@aws-amplify/ui-react/styles.css';
import React from 'react';
import { withAuthenticator } from '@aws-amplify/ui-react';
import Navbar from './Navbar';

//Signin page. Currently locks people out if they dont sign in so they cant use navbar which is kinda
//Not great but it's fine.
function SignIn({ signOut, user }) {
    return (
        <>
            <Navbar />
            <div className="p-4">
                <h1 className="text-2xl font-bold mb-4 text-white">Welcome, {user.username}!</h1>
                <button
                    onClick={signOut}
                    className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
                >
                    Sign out
                </button>
            </div>
        </>
    );
}

export default withAuthenticator(SignIn);
