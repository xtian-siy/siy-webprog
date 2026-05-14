import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import F1SignupVideo from '../../assets/vids/F1Signup.mp4';
import { registerUser } from '../../services/UserService';

const SignUpPage = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        type: '',
        email: '',
        password: '',
        age: '',           // New field from image_75f198.png
        gender: '',        // New field from image_75f198.png
        contactNumber: '', // New field from image_75f198.png
        address: '',
        // New field from image_75f198.png
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const username = formData.email.split('@')[0] + '_' + Math.floor(Math.random() * 1000);

            await registerUser({
                ...formData,
                username,
                isActive: true, // Set to true as seen in image_75f198.png
            });

            navigate('/auth/signin');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>
            {/* Left side */}
            <div style={{ position: 'relative', width: '50%', overflow: 'hidden' }}>
                <video
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    src={F1SignupVideo}
                    autoPlay loop muted playsInline
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.3))' }} />
                <div style={{ position: 'absolute', bottom: 40, left: 40, color: 'white' }}>
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>Join the Grid</p>
                    <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1, margin: 0 }}>Start Your<br />F1 Journey</h2>
                </div>
            </div>

            {/* Right side */}
            <div style={{ width: '50%', background: '#09090b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 64px', overflowY: 'auto' }}>
                <div style={{ width: '100%', maxWidth: 450 }}> {/* Increased maxWidth slightly for new fields */}
                    <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ef4444', marginBottom: 8 }}>Create Account</p>
                    <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', margin: '0 0 8px 0' }}>Sign Up</h1>

                    {error && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 16 }}>{error}</p>}

                    <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Row 1: Names */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                                <label style={labelStyle}>First Name</label>
                                <input name="firstName" type="text" required value={formData.firstName} onChange={handleChange} style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>Last Name</label>
                                <input name="lastName" type="text" required value={formData.lastName} onChange={handleChange} style={inputStyle} />
                            </div>
                        </div>

                        {/* Row 1.5: User Type */}
                        <div>
                            <label style={labelStyle}>User Type</label>
                            <select name="type" value={formData.type} onChange={handleChange} style={inputStyle}>
                                <option value="">Select User Type</option>
                                <option value="viewer">Viewer</option>
                                <option value="editor">Editor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        {/* Row 2: Email and Contact */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                                <label style={labelStyle}>Email Address</label>
                                <input name="email" type="email" required value={formData.email} onChange={handleChange} style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>Contact Number</label>
                                <input name="contactNumber" type="text" value={formData.contactNumber} onChange={handleChange} style={inputStyle} />
                            </div>
                        </div>

                        {/* Row 3: Age and Gender */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                                <label style={labelStyle}>Age</label>
                                <input name="age" type="number" value={formData.age} onChange={handleChange} style={inputStyle} />
                            </div>
                            <div>
                                <label style={labelStyle}>Gender</label>
                                <select name="gender" value={formData.gender} onChange={handleChange} style={inputStyle}>
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Row 4: Password and Address */}
                        <div>
                            <label style={labelStyle}>Password</label>
                            <input name="password" type="password" required value={formData.password} onChange={handleChange} style={inputStyle} />
                        </div>

                        <div>
                            <label style={labelStyle}>Address</label>
                            <textarea name="address" rows="2" value={formData.address} onChange={handleChange} style={{ ...inputStyle, height: 'auto' }} />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-red-600 text-white py-[13px] text-[11px] font-bold uppercase cursor-pointer"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </form>

                    <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #27272a', fontSize: 13, color: '#71717a' }}>
                        Already have an account? <Link to="/auth/signin" style={{ fontWeight: 700, color: '#ef4444', textDecoration: 'none' }}>Log In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

const labelStyle = { fontSize: 11, fontWeight: 600, color: '#a1a1aa' };
const inputStyle = { marginTop: 8, width: '100%', borderRadius: 12, border: '1px solid #3f3f46', background: '#18181b', padding: '12px 16px', fontSize: 14, color: 'white', outline: 'none', boxSizing: 'border-box' };

export default SignUpPage;