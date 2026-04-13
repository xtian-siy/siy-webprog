import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import F1SignupVideo from '../../assets/vids/F1Signup.mp4';

const SignUpPage = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>

            {/* left side */}
            <div style={{ position: 'relative', width: '50%', overflow: 'hidden' }}>
                <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={F1SignupVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))' }} />

                <div style={{ position: 'absolute', bottom: 40, left: 40, color: 'white' }}>
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>
                        Join the Grid
                    </p>
                    <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
                        Start Your<br />F1 Journey
                    </h2>
                    <p style={{ marginTop: 12, fontSize: 13, color: '#a1a1aa', maxWidth: 260, lineHeight: 1.6 }}>
                        Follow every race, every driver, every second of the season.
                    </p>
                </div>

                <div style={{ position: 'absolute', top: 32, left: 40 }}>
                    <span style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.05em' }}>
                        F<span style={{ color: '#ef4444' }}>1</span>
                    </span>
                </div>
            </div>

            {/* right side */}
            <div style={{ width: '50%', background: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 64px', overflowY: 'auto' }}>
                <div style={{ width: '100%', maxWidth: 380 }}>

                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>
                        Create Account
                    </p>
                    <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', margin: '0 0 8px 0', letterSpacing: '-0.02em' }}>
                        Sign Up
                    </h1>
                    <p style={{ fontSize: 13, color: '#71717a', marginBottom: 32, lineHeight: 1.6 }}>
                        Create your account and get full access to the F1 experience.
                    </p>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                                <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Max"
                                    autoComplete="given-name"
                                    style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                                />
                            </div>
                            <div>
                                <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa' }}>
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Verstappen"
                                    autoComplete="family-name"
                                    style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                                />
                            </div>
                        </div>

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
                                autoComplete="new-password"
                                style={{ marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' }}
                            />
                            <p style={{ marginTop: 6, fontSize: 11, color: '#52525b' }}>
                                Use a secure password with letters, numbers, and symbols.
                            </p>
                        </div>

                        <Button
                            type="submit"
                            className="w-full rounded-xl bg-red-600 text-white py-[13px] text-[11px] font-bold tracking-[0.2em] uppercase border-none cursor-pointer"
                        >
                            Create Account
                        </Button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ flex: 1, height: 1, background: '#27272a' }} />
                            <span style={{ fontSize: 11, color: '#52525b' }}>or sign up with</span>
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
                        Already have an account?{' '}
                        <Link to="/auth/signin" style={{ fontWeight: 700, color: '#ef4444', textDecoration: 'none' }}>
                            Log In
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignUpPage;