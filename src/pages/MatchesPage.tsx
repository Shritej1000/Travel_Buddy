import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Filter, MessageCircle, UserPlus, ShieldCheck } from 'lucide-react';
import styles from './MatchesPage.module.css';
import { useAuth } from '../context/AuthContext';

// Mock data for the UI
const MOCK_PARTNERS = [
    {
        id: 1,
        name: "Sarah Jenkins",
        age: 28,
        location: "New York, USA",
        destination: "Japan or South Korea",
        bio: "Looking for an adventourous partner to explore East Asia. Love street food, photography, and hiking.",
        interests: ["Photography", "Foodie", "Hiking"],
        verified: true,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "David Chen",
        age: 32,
        location: "London, UK",
        destination: "Patagonia, Argentina",
        bio: "Experienced backpacker looking for a buddy or small group to tackle the W Trek this coming November.",
        interests: ["Backpacking", "Nature", "Budget"],
        verified: true,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        age: 26,
        location: "Madrid, Spain",
        destination: "Bali, Indonesia",
        bio: "Digital nomad traveling to Southeast Asia. Would love to split a villa and co-work!",
        interests: ["Digital Nomad", "Culture", "Beaches"],
        verified: false,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Michael Smith",
        age: 45,
        location: "Toronto, Canada",
        destination: "Alps, Switzerland",
        bio: "Planning a luxury ski trip. Seeking someone who enjoys the slopes and good wine in the evenings.",
        interests: ["Skiing", "Luxury", "Wine"],
        verified: true,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

const MatchesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const { user, connectPartner, connectedPartners } = useAuth();

    return (
        <div className={styles.matchesContainer}>
            <aside className={styles.sidebar}>
                <h3 className={styles.sidebarTitle}>
                    <Filter size={20} />
                    Filters
                </h3>

                <div className={styles.filterGroup}>
                    <h4>Destination</h4>
                    <input
                        type="text"
                        className={styles.filterInput}
                        placeholder="e.g. Japan, Paris..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className={styles.filterGroup}>
                    <h4>Travel Style</h4>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Backpacking & Budget
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Luxury & Comfort
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Digital Nomad
                    </label>
                </div>

                <div className={styles.filterGroup}>
                    <h4>Interests</h4>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Nature & Hiking
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Food & Culinary
                    </label>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" /> Culture & History
                    </label>
                </div>

                <button className={`btn btn-primary ${styles.applyBtn}`}>Apply Filters</button>
            </aside>

            <section className={styles.resultsArea}>
                <div className={styles.resultsHeader}>
                    <h2>Partner Matches</h2>
                    <span className={styles.resultsCount}>{MOCK_PARTNERS.length} travelers found</span>
                </div>

                <div className={styles.userGrid}>
                    {MOCK_PARTNERS.map(partner => {
                        const isConnected = connectedPartners.some(p => p.id === partner.id);
                        return (
                            <div key={partner.id} className={styles.userCard}>
                                <img src={partner.image} alt={partner.name} className={styles.userImage} />

                                <div className={styles.userInfo}>
                                    <div className={styles.userHeaderRow}>
                                        <h3 className={styles.userName}>{partner.name}, {partner.age}</h3>
                                        {partner.verified && (
                                            <span className={styles.userVerification} title="Verified Identity">
                                                <ShieldCheck size={14} /> Verified
                                            </span>
                                        )}
                                    </div>

                                    <div className={styles.userDetails}>
                                        <MapPin size={16} /> Lives in {partner.location}
                                    </div>

                                    <p className={styles.userBio}>"{partner.bio}"</p>

                                    <div className={styles.userTags}>
                                        {partner.interests.map(tag => (
                                            <span key={tag} className={styles.tag}>{tag}</span>
                                        ))}
                                    </div>

                                    <div className={styles.cardActions}>
                                        <button
                                            className={`btn btn-primary ${styles.actionBtn}`}
                                            onClick={() => navigate('/chat')}
                                        >
                                            <MessageCircle size={18} /> Chat
                                        </button>
                                        <button
                                            className={`btn btn-outline ${styles.actionBtn}`}
                                            onClick={() => {
                                                if (!user) {
                                                    alert("Please login first to connect with partners!");
                                                    navigate('/login');
                                                    return;
                                                }
                                                connectPartner({ id: partner.id, name: partner.name, image: partner.image });
                                                alert(`Successfully connected with ${partner.name}!`);
                                            }}
                                            disabled={isConnected}
                                        >
                                            <UserPlus size={18} /> {isConnected ? 'Connected' : 'Connect'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>
        </div>
    );
};

export default MatchesPage;
