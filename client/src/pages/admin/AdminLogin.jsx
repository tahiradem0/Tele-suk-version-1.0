import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import '../../styles/global.css';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple secure check for MVP - in production this should be backend auth
        // Using a clear "admin123" for demo purposes or a specific requested one
        if (password === 'admin123') {
            localStorage.setItem('admin_session', 'true');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid Access Code');
        }
    };

    return (
        <div style={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f8f9fc'
        }}>
            <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '24px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                width: '100%',
                maxWidth: '400px',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    background: '#1a1b1e',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                }}>
                    <Lock color="white" size={32} />
                </div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Admin Access</h1>
                <p style={{ color: '#868e96', marginBottom: '2rem' }}>Enter your security code to continue</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="password"
                        placeholder="Security Code"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            padding: '1rem',
                            borderRadius: '12px',
                            border: '1px solid #eee',
                            fontSize: '1rem',
                            outline: 'none',
                            background: '#f8f9fc',
                            transition: 'border 0.2s',
                        }}
                    />

                    {error && <p style={{ color: '#ff4444', fontSize: '0.9rem', textAlign: 'left' }}>{error}</p>}

                    <button
                        type="submit"
                        style={{
                            background: '#1a1b1e',
                            color: 'white',
                            padding: '1rem',
                            borderRadius: '12px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            marginTop: '0.5rem'
                        }}
                    >
                        Access Control Room <ArrowRight size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
