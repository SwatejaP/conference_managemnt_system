"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './register.module.css';
import Link from 'next/link';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('EMPLOYEE');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role }),
            });
            const data = await res.json();
            if (res.ok) {
                router.push('/login');
            } else {
                alert(data.error || 'Registration failed');
            }
        } catch (err) {
            alert('An error occurred. Is the backend running?');
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.registerCard}>
                <div className={styles.registerHeader}>
                    <h1>Create Account</h1>
                    <p>Join your team to start booking rooms</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            className="input-field"
                            type="email"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            className="input-field"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="role">Role</label>
                        <select
                            id="role"
                            className="input-field"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="EMPLOYEE">Employee</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                    </div>
                    <button className="btn-primary" type="submit" style={{ width: '100%' }}>
                        Sign Up
                    </button>
                    <div className={styles.signinLink}>
                        <span>Already have an account? </span>
                        <Link href="/login">Sign in</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
