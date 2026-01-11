"use client";
import { useState, useEffect } from 'react';
import styles from './admin.module.css';

export default function AdminRooms() {
    const [rooms, setRooms] = useState([]);
    const [filteredRooms, setFilteredRooms] = useState([]);
    const [search, setSearch] = useState('');

    // Form States
    const [name, setName] = useState('');
    const [capacity, setCapacity] = useState('');
    const [location, setLocation] = useState('');
    const [facilities, setFacilities] = useState('');

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        setFilteredRooms(
            rooms.filter(r =>
                r.name.toLowerCase().includes(search.toLowerCase()) ||
                r.location.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, rooms]);

    const fetchRooms = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/rooms', { credentials: 'include' });
            const data = await res.json();
            if (res.ok) setRooms(data);
        } catch (e) {
            console.error("Fetch error", e);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/rooms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    capacity: parseInt(capacity),
                    location,
                    facilities: facilities.split(',').map(f => f.trim())
                }),
                credentials: 'include'
            });

            if (res.ok) {
                fetchRooms();
                setName('');
                setCapacity('');
                setLocation('');
                setFacilities('');
                alert("Room created successfully");
            } else {
                const data = await res.json();
                alert(data.error);
            }
        } catch (e) {
            alert("Error creating room");
        }
    };

    return (
        <div className={styles.adminContainer}>
            <header className={styles.header}>
                <div>
                    <h1>Room Management</h1>
                    <p style={{ color: '#64748b' }}>Admin Control Panel</p>
                </div>
            </header>

            <div className={styles.createFormCard}>
                <h3 className={styles.cardTitle}>Add New Room</h3>
                <form onSubmit={handleCreate} className={styles.formGrid}>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Room Name</label>
                        <input className="input-field" placeholder="e.g. Executive Boardroom" value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Capacity</label>
                        <input className="input-field" type="number" placeholder="20" value={capacity} onChange={e => setCapacity(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Location</label>
                        <input className="input-field" placeholder="e.g. 2nd Floor" value={location} onChange={e => setLocation(e.target.value)} required />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Facilities</label>
                        <input className="input-field" placeholder="Projector, Whiteboard..." value={facilities} onChange={e => setFacilities(e.target.value)} />
                        <span className="helper-text">Comma separated values</span>
                    </div>
                    <button className="btn-primary" type="submit" style={{ gridColumn: '1 / -1', width: 'fit-content' }}>
                        Create Room
                    </button>
                </form>
            </div>

            <div className={styles.roomsSection}>
                <div className={styles.controls}>
                    <input
                        className={styles.searchInput}
                        placeholder="Search rooms by name or location..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className={styles.roomsGrid}>
                    {filteredRooms.map(room => (
                        <div key={room.id} className={styles.roomCard}>
                            <h3 className={styles.roomName}>{room.name}</h3>
                            <div className={styles.roomDetails}>
                                <p><strong>Capacity:</strong> {room.capacity} People</p>
                                <p><strong>Location:</strong> {room.location}</p>
                                <p><strong>Facilities:</strong> {room.facilities.join(', ')}</p>
                            </div>
                        </div>
                    ))}
                    {filteredRooms.length === 0 && (
                        <p style={{ gridColumn: '1 / -1', color: '#64748b' }}>No rooms found matching your search.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
