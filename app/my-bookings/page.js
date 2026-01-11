"use client";
import { useState, useEffect } from 'react';
import styles from './my-bookings.module.css';

export default function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/bookings', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setBookings(data);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleCancel = async (id) => {
        if (!confirm('Are you sure you want to cancel this booking?')) return;

        try {
            const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            if (res.ok) {
                setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
            } else {
                alert('Failed to cancel');
            }
        } catch (error) {
            alert('Error cancelling booking');
        }
    };

    if (loading) {
        return (
            <div className={styles.container} style={{ justifyContent: 'center', color: '#64748b' }}>
                <p>Loading bookings...</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>My Bookings</h1>
                <p>Manage your upcoming and past meetings</p>
            </header>

            <div className={styles.tableCard}>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Room Details</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => {
                                const start = new Date(booking.startTime);
                                const end = new Date(booking.endTime);
                                const statusClass =
                                    booking.status === 'CONFIRMED' ? styles.statusConfirmed :
                                        booking.status === 'CANCELLED' ? styles.statusCancelled :
                                            styles.statusPending;

                                return (
                                    <tr key={booking.id}>
                                        <td>
                                            <div style={{ fontWeight: 500, color: '#0f172a' }}>{booking.room?.name || 'Unknown Room'}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{booking.room?.location}</div>
                                        </td>
                                        <td>{start.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</td>
                                        <td>
                                            {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td>
                                            <span className={`${styles.statusBadge} ${statusClass}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td>
                                            {booking.status !== 'CANCELLED' && (
                                                <button
                                                    className={styles.cancelBtn}
                                                    onClick={() => handleCancel(booking.id)}
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {bookings.length === 0 && (
                    <div className={styles.emptyState}>
                        <p>No bookings found. Head to the dashboard to book a room.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
