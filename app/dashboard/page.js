"use client";
import { useState, useEffect } from 'react';
import styles from './dashboard.module.css';

export default function Dashboard() {
    const [rooms, setRooms] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [bookingData, setBookingData] = useState({});

    useEffect(() => {
        // Fetch Rooms
        fetch('http://localhost:5000/api/rooms', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setRooms(data);
            })
            .catch(err => console.error("Failed to fetch rooms", err));

        // Fetch User Bookings (for stats)
        fetch('http://localhost:5000/api/bookings', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setBookings(data);
            })
            .catch(err => console.error("Failed to fetch bookings", err));
    }, []);

    const handleBook = async (roomId) => {
        const { date, startTime, endTime } = bookingData[roomId] || {};
        if (!date || !startTime || !endTime) return alert('Please select date and time');

        const start = new Date(`${date}T${startTime}`);
        const end = new Date(`${date}T${endTime}`);

        try {
            const res = await fetch('http://localhost:5000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    roomId,
                    startTime: start.toISOString(),
                    endTime: end.toISOString()
                }),
                credentials: 'include'
            });

            const data = await res.json();
            if (res.ok) {
                alert('Booking Confirmed!');
                // Refresh bookings for stats
                fetch('http://localhost:5000/api/bookings', { credentials: 'include' })
                    .then(res => res.json())
                    .then(d => setBookings(d));
            } else {
                alert(`Booking Failed: ${data.error}`);
            }
        } catch (error) {
            console.error("Booking error:", error);
            alert("An error occurred while booking.");
        }
    };

    const updateBookingData = (roomId, field, value) => {
        setBookingData(prev => ({
            ...prev,
            [roomId]: { ...prev[roomId], [field]: value }
        }));
    };

    // Calculate Stats
    const totalRooms = rooms.length;
    const activeBookings = bookings.filter(b => b.status === 'CONFIRMED').length;
    const pendingBookings = bookings.filter(b => b.status === 'PENDING').length;
    // Assuming backend might have PENDING in future, currently defaults to CONFIRMED.
    // For now we can show "Upcoming" based on date.
    const upcomingBookings = bookings.filter(b => new Date(b.startTime) > new Date() && b.status !== 'CANCELLED').length;

    return (
        <div className={styles.dashboardContainer}>
            <header className={styles.header}>
                <h1>Dashboard</h1>
                <p>Welcome back! Here's what's happening today.</p>
            </header>

            {/* Summary Cards */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <span className={styles.statLabel}>Total Rooms</span>
                    <span className={styles.statValue}>{totalRooms}</span>
                    <span className={styles.statDesc}>Available to book</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statLabel}>Your Upcoming</span>
                    <span className={styles.statValue}>{upcomingBookings}</span>
                    <span className={styles.statDesc} style={{ color: '#2563eb' }}>Scheduled meetings</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statLabel}>Active Bookings</span>
                    <span className={styles.statValue}>{activeBookings}</span>
                    <span className={styles.statDesc}>Total confirmed</span>
                </div>
            </div>

            <h2 className={styles.sectionTitle}>Available Rooms</h2>

            <div className={styles.roomsGrid}>
                {rooms.map(room => (
                    <div key={room.id} className={styles.roomCard}>
                        <div className={styles.roomHeader}>
                            <span className={styles.roomName}>{room.name}</span>
                            <span className={styles.roomCapacity}>{room.capacity} Pax</span>
                        </div>

                        <div className={styles.roomBody}>
                            <p className={styles.roomLocation}>📍 {room.location}</p>
                            <div className={styles.roomFacilities}>
                                {room.facilities.map((fac, i) => (
                                    <span key={i} className={styles.facilityTag}>{fac}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.roomFooter}>
                            <div style={{ display: 'grid', gap: '0.75rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.8rem', color: '#64748b' }}>Date</label>
                                    <input className="input-field" type="date" onChange={e => updateBookingData(room.id, 'date', e.target.value)} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', color: '#64748b' }}>Start</label>
                                        <input className="input-field" type="time" onChange={e => updateBookingData(room.id, 'startTime', e.target.value)} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', color: '#64748b' }}>End</label>
                                        <input className="input-field" type="time" onChange={e => updateBookingData(room.id, 'endTime', e.target.value)} />
                                    </div>
                                </div>
                                <button className="btn-primary" onClick={() => handleBook(room.id)} style={{ width: '100%', marginTop: '0.5rem' }}>
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {rooms.length === 0 && (
                <div style={{ padding: '3rem', textAlign: 'center', background: '#fff', borderRadius: '0.8rem', border: '1px solid #e2e8f0' }}>
                    <p style={{ color: '#64748b' }}>No rooms available at the moment. Please check back later.</p>
                </div>
            )}
        </div>
    );
}
