import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import F1LoginVideo from '../../assets/vids/F1Login.mp4';
import { loginUser } from '../../services/UserService';

function SignInPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const { data } = await loginUser({ email, password });

            // ← ADDED: Block viewers from logging into the dashboard
            if (data.type === 'viewer') {
                setError('Viewer accounts cannot access the dashboard.');
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('firstName', data.firstName);
            localStorage.setItem('type', data.type);

            navigate('/dashboard', {
                state: { firstName: data.firstName, type: data.type },
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>
            {/* Left side: Video Background */}
            <div style={{ position: 'relative', width: '50%', overflow: 'hidden' }}>
                <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={F1LoginVideo}
                    autoPlay loop muted playsInline
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))' }} />
                <div style={{ position: 'absolute', bottom: 40, left: 40, color: 'white' }}>
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>Welcome Back</p>
                    <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>This is<br />Formula 1</h2>
                    <p style={{ marginTop: 12, fontSize: 13, color: '#a1a1aa', maxWidth: 260, lineHeight: 1.6 }}>Every millisecond. Every corner. Every race.</p>
                </div>
                <div style={{ position: 'absolute', top: 32, left: 40 }}>
                    <span style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.05em' }}>
                        F<span style={{ color: '#ef4444' }}>1</span>
                    </span>
                </div>
            </div>

            {/* Right side: Login Form */}
            <div style={{ width: '50%', background: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 64px' }}>
                <div style={{ width: '100%', maxWidth: 380 }}>
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>Sign In</p>
                    <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>Log In</h1>
                    <p style={{ fontSize: 13, color: '#71717a', marginBottom: 32, lineHeight: 1.6 }}>Access your account and the full F1 experience.</p>

                    {error && <p style={{ color: '#ef4444', fontSize: 12, marginBottom: 16 }}>{error}</p>}

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>Email Address</label>
                            <input
                                type="email" placeholder="your@email.com" autoComplete="email"
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>Password</label>
                            <input
                                type="password" placeholder="••••••••" autoComplete="current-password"
                                value={password} onChange={(e) => setPassword(e.target.value)}
                                style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full rounded-xl bg-red-600 text-white py-[13px] text-[11px] font-bold tracking-[0.2em] uppercase border-none cursor-pointer">
                            Log In
                        </Button>
                    </form>

                    <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #27272a', fontSize: 13, color: '#71717a' }}>
                        No account yet?{' '}
                        <Link to="/auth/signup" style={{ fontWeight: 700, color: '#ef4444', textDecoration: 'none' }}>Sign Up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignInPage;