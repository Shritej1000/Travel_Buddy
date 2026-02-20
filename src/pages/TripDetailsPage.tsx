import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Users, ChevronLeft, CalendarClock } from 'lucide-react';
import styles from './TripDetailsPage.module.css';
import { MOCK_TRIPS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const TripDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();

    const trip = MOCK_TRIPS.find(t => t.id === Number(id));

    if (!trip) {
        return <div className="container" style={{ padding: '4rem 20px', textAlign: 'center' }}>Trip not found.</div>;
    }

    const handleJoinRequest = () => {
        if (!user) {
            alert("Please log in to join trips.");
            navigate('/login');
            return;
        }
        alert(`Request sent to join ${trip.title}!`);
    };

    return (
        <div className={styles.detailsContainer}>
            <Link to="/trips" className={styles.backBtn}>
                <ChevronLeft size={20} /> Back to Trips
            </Link>

            <img src={trip.image} alt={trip.title} className={styles.heroImage} />

            <div className={styles.headerRow}>
                <div>
                    <h1 className={styles.tripTitle}>{trip.title}</h1>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <MapPin size={18} /> {trip.destination}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Calendar size={18} /> {trip.dates}
                        </span>
                    </div>

                    <div className={styles.creatorInfo}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {trip.posterName.charAt(0)}
                        </div>
                        <div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Organized by</div>
                            <div style={{ fontWeight: 600 }}>{trip.posterName}</div>
                        </div>
                    </div>
                </div>

                <div className={styles.joinCard}>
                    <div className={styles.statRow}>
                        <span style={{ color: 'var(--text-muted)' }}>Estimated Budget</span>
                        <span style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><DollarSign size={16} /> {trip.budget}</span>
                    </div>
                    <div className={styles.statRow}>
                        <span style={{ color: 'var(--text-muted)' }}>Spots Left</span>
                        <span style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={16} /> {trip.spotsLeft} available</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={handleJoinRequest}>
                        Request to Join Trip
                    </button>
                </div>
            </div>

            <div>
                <h2 className={styles.sectionTitle}>About this Trip</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: 'var(--text-main)' }}>
                    {trip.description}
                </p>
            </div>

            <div>
                <h2 className={styles.sectionTitle}><CalendarClock size={24} /> Itinerary</h2>
                <div className={styles.itineraryList}>
                    {trip.itinerary.map(item => (
                        <div key={item.day} className={styles.itineraryDay}>
                            <div className={styles.dayNumber}>D{item.day}</div>
                            <div className={styles.dayContent}>
                                <div className={styles.dayTitle}>Day {item.day} Plan</div>
                                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{item.plan}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TripDetailsPage;
