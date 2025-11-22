import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useLocation } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

import Button from '../components/commons/Button.jsx';

import { userLogin } from '../services/userService.js';


function LoginPage({ location }) {
    const navigate = useNavigate();
    const { dispatch } = useGlobalReducer(); // Get dispatch

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);;
    const [showModal, setShowModal] = useState(false);
    useEffect(() => {
        if (location === "Private") {
            setShowModal(true)
        }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const body = { email: email, password: password }
            const data = await userLogin(body);
            var user = JSON.stringify(data.user);
            const listaTask = [
                { "comer": "agua" }
            ]

            // Dispatch the action to the store reducer
            await dispatch({
                type: "LOGIN_SUCCESS",
                payload: { user: user, token: data.token, refresh_token: data.refresh_token, tasks: listaTask }
            });


            navigate("/private"); // Redirect after successful dispatch
        } catch (err) {
            console.error("Login failed: ", err); // Log the actual error
            setError("Error al iniciar sesión. Verifica tus credenciales. ");
        } finally {
            setLoading(false);
        }
    };

    return (
        // Added class for specific styling
        <div className="auth-page-container d-flex flex-column align-items-center justify-content-center min-vh-100 p-3">
            <div>
                {showModal && (
                    <div className="alert alert-danger" role="alert">
                        <p className="mb-0">Necesitas iniciar sesión para poder acceder a private</p>
                    </div>
                )}

            </div>
            <p className="auth-slogan lead text-center mb-5 mx-auto" style={{ maxWidth: '400px' }}>
                Inicie sesión
            </p>

            {/* Login Card */}
            <div className="auth-card card shadow-lg p-4" style={{ maxWidth: '380px', width: '100%' }}>
                <h2 className="card-title text-center h4 mb-4">Log In</h2>

                {error && <p className="text-danger text-center mb-3">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label text-muted">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            className="form-control custom-input" // Use custom input style if defined
                            placeholder="you@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="form-label text-muted">Password</label>
                        <input
                            type="password"
                            id="password"
                            className="form-control custom-input"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="d-grid gap-2">
                        <Button type="submit" size="lg" variant="primary" fullWidth disabled={loading}>
                            {loading ? 'Logging in…' : 'LOG IN'}
                        </Button>
                    </div>
                </form>

                <div className="mt-4 text-center">
                    <Link to="/register" className="btn btn-link">
                        You don't have an account? Sign Up!
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;