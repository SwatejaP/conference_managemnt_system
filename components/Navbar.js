"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.brand}>ConfRoom</Link>
            <div className={styles.navLinks}>
                <Link href="/dashboard" className={`${styles.navLink} ${isActive('/dashboard') ? styles.active : ''}`}>
                    Dashboard
                </Link>
                <Link href="/my-bookings" className={`${styles.navLink} ${isActive('/my-bookings') ? styles.active : ''}`}>
                    My Bookings
                </Link>
                <button
                    className={styles.logoutButton}
                    onClick={(e) => {
                        e.preventDefault();
                        document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
                        window.location.href = '/login';
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
