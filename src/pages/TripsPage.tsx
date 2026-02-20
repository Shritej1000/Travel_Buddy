import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, DollarSign, Plus } from 'lucide-react';
import styles from './Directory.module.css';
import { MOCK_TRIPS } from '../data/mockData';

const TripsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    return (
        <div className="container" style={{ padding: '2rem 20px', maxWidth: '1400px', margin: '0 auto' }}>
            <div className={styles.pageHeader}>
                <div>
                    <h1 className={styles.pageTitle}>Discover Trips</h1>
                    <p className={styles.pageSubtitle}>Browse itineraries posted by travelers and request to join their journey.</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', borderRadius: '100px' }}>
                    <Plus size={20} /> Post a Trip
                </button>
            </div>

            <div className={styles.searchContainer}>
                <div style={{ position: 'relative', flexGrow: 1 }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search by destination or keywords..."
                        className={styles.searchInput}
                        style={{ paddingLeft: '2.75rem', width: '100%' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.grid}>
                {MOCK_TRIPS.map(trip => (
                    <div key={trip.id} className={styles.card}>
                        <div style={{ position: 'relative' }}>
                            <img src={trip.image} alt={trip.title} className={styles.cardImage} />
                            <div className={styles.badge} style={{ backgroundColor: 'var(--primary-color)' }}>
                                {trip.spotsLeft} spots left
                            </div>
                        </div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{trip.title}</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '0.5rem 0 1.5rem 0' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <MapPin size={16} /> {trip.destination}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Calendar size={16} /> {trip.dates}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <DollarSign size={16} /> {trip.budget}
                                </div>
                            </div>

                            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Posted by <strong style={{ color: 'var(--text-main)' }}>{trip.posterName}</strong></span>
                                <button
                                    className="btn btn-primary"
                                    style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
                                    onClick={() => navigate(`/trips/${trip.id}`)}
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TripsPage;
