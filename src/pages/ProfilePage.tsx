import { Edit2, MapPin, User, ShieldCheck, Settings, BookOpen, Users, Hash } from 'lucide-react';
import styles from './ProfilePage.module.css';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const ProfilePage = () => {
    const { user, joinedGroups, connectedPartners } = useAuth();

    if (!user) {
        // If there is no logic stored in the auth context, redirect to login
        return <Navigate to="/login" replace />;
    }

    return (
        <div className={styles.profileContainer}>
            <div className={styles.coverPhoto}>
                <div className={styles.profileHeader}>
                    <img
                        src={user.avatar}
                        alt="Profile Avatar"
                        className={styles.avatar}
                    />
                    <div className={styles.headerInfo}>
                        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {user.name}
                            <span title="Verified Profile" style={{ display: 'flex', color: 'var(--success-color)' }}>
                                <ShieldCheck size={24} />
                            </span>
                        </h1>
                        <p><MapPin size={18} /> {user.location}</p>
                    </div>
                </div>
            </div>

            <div className={styles.mainGrid}>
                {/* Left Column: About & Bio */}
                <div>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <User size={20} />
                            About Me
                        </h2>
                        <p className={styles.bioText}>
                            {user.bio}
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <Users size={20} />
                            Connections ({connectedPartners.length})
                        </h2>
                        {connectedPartners.length === 0 ? (
                            <p className={styles.bioText}>You haven't connected with anyone yet. <Link to="/matches" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Find partners!</Link></p>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {connectedPartners.map(partner => (
                                    <div key={partner.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--surface-color)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                        <img src={partner.image} alt={partner.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
                                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{partner.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <Hash size={20} />
                            Joined Groups ({joinedGroups.length})
                        </h2>
                        {joinedGroups.length === 0 ? (
                            <p className={styles.bioText}>You haven't joined any groups yet. <Link to="/groups" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Discover groups!</Link></p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {joinedGroups.map(group => (
                                    <div key={group.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface-color)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                        <img src={group.image} alt={group.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                                        <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{group.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Travel Preferences */}
                <div>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <BookOpen size={20} />
                            Interests & Hobbies
                        </h2>
                        <div className={styles.tags}>
                            <span className={styles.tag}>Digital Nomad</span>
                            <span className={styles.tag}>Photography</span>
                            <span className={styles.tag}>Culinary Tours</span>
                            <span className={styles.tag}>Yoga</span>
                        </div>
                    </section>

                    <section className={styles.section}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                            <h2 className={styles.sectionTitle} style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                                <Settings size={20} />
                                Travel Style
                            </h2>
                            <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
                                <Edit2 size={16} />
                            </button>
                        </div>

                        <ul className={styles.preferencesList}>
                            <li className={styles.preferenceItem}>
                                <span className={styles.prefLabel}>Budget Type</span>
                                <span className={styles.prefValue}>Moderate / Mid-range</span>
                            </li>
                            <li className={styles.preferenceItem}>
                                <span className={styles.prefLabel}>Next Destination</span>
                                <span className={styles.prefValue}>Southeast Asia</span>
                            </li>
                            <li className={styles.preferenceItem}>
                                <span className={styles.prefLabel}>Availability</span>
                                <span className={styles.prefValue}>Oct - Dec</span>
                            </li>
                            <li className={styles.preferenceItem}>
                                <span className={styles.prefLabel}>Travel Pace</span>
                                <span className={styles.prefValue}>Slow / Relaxed</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
