import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import F1LoginVideo from '../../assets/vids/F1Login.mp4';

const SignInPage = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>

            {/* left side  */}
            <div style={{ position: 'relative', width: '50%', overflow: 'hidden' }}>
                <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={F1LoginVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))' }} />

                <div style={{ position: 'absolute', bottom: 40, left: 40, color: 'white' }}>
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>
                        Welcome Back
                    </p>
                    <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
                        This is<br />Formula 1
                    </h2>
                    <p style={{ marginTop: 12, fontSize: 13, color: '#a1a1aa', maxWidth: 260, lineHeight: 1.6 }}>
                        Every millisecond. Every corner. Every race.
                    </p>
                </div>

                <div style={{ position: 'absolute', top: 32, left: 40 }}>
                    <span style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.05em' }}>
                        F<span style={{ color: '#ef4444' }}>1</span>
                    </span>
                </div>
            </div>

            {/* righ side */}
            <div style={{ width: '50%', background: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 64px' }}>
                <div style={{ width: '100%', maxWidth: 380 }}>

                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>
                        Sign In
                    </p>
                    <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
                        Log In
                    </h1>
                    <p style={{ fontSize: 13, color: '#71717a', marginBottom: 32, lineHeight: 1.6 }}>
                        Access your account and the full F1 experience.
                    </p>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                        <div>
                            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                autoComplete="email"
                                style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                            />
                        </div>

                        <div>
                            <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>
                                Password
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                autoComplete="current-password"
                                style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                            />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#a1a1aa', cursor: 'pointer' }}>
                                <input type="checkbox" style={{ accentColor: '#ef4444' }} />
                                Remember me
                            </label>
                            <button type="button" style={{ fontSize: 12, color: '#a1a1aa', background: 'none', border: 'none', cursor: 'pointer' }}>
                                Forgot Password?
                            </button>
                        </div>

                        <Button Link to="/"
                            type="submit"
                            className="w-full rounded-xl bg-red-600 text-white py-[13px] text-[11px] font-bold tracking-[0.2em] uppercase border-none cursor-pointer"
                        >
                            Log In
                        </Button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ flex: 1, height: 1, background: '#27272a' }} />
                            <span style={{ fontSize: 11, color: '#52525b' }}>or continue with</span>
                            <div style={{ flex: 1, height: 1, background: '#27272a' }} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <Button type="button" variant="secondary" className="w-full rounded-xl py-3 text-[11px] tracking-[0.2em]">
                                Google
                            </Button>
                            <Button type="button" variant="secondary" className="w-full rounded-xl py-3 text-[11px] tracking-[0.2em]">
                                Apple
                            </Button>
                        </div>

                    </form>

                    <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #27272a', fontSize: 13, color: '#71717a' }}>
                        No account yet?{' '}
                        <Link to="/auth/signup" style={{ fontWeight: 700, color: '#ef4444', textDecoration: 'none' }}>
                            Sign Up
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignInPage;