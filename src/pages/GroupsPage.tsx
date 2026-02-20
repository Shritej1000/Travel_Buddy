import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, Shield, Plus, Hash } from 'lucide-react';
import styles from './Directory.module.css';
import { useAuth } from '../context/AuthContext';

const MOCK_GROUPS = [
    {
        id: 1,
        name: "Backpackers Europe 2024",
        description: "A community for anyone planning to backpack across Europe this summer. Share itineraries, tips, and find train buddies!",
        members: 1240,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Digital Nomads Bali",
        description: "Co-working and co-living arrangements for remote workers heading to Canggu and Ubud. Wi-Fi speeds and cafe recommendations.",
        members: 850,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Patagonia W-Trek Planners",
        description: "Private group for organizing logistics, gear sharing, and campsite bookings for the upcoming season in Torres del Paine.",
        members: 42,
        isPrivate: true,
        image: "https://images.unsplash.com/photo-1533250550596-3a7801851e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Tokyo Foodie Tour",
        description: "Looking for people to split the cost of high-end omakase and izakaya hopping in Tokyo. Food lovers only!",
        members: 128,
        isPrivate: false,
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

const GroupsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const { user, joinGroup, joinedGroups } = useAuth();

    return (
        <div className="container" style={{ padding: '2rem 20px', maxWidth: '1400px', margin: '0 auto' }}>
            <div className={styles.pageHeader}>
                <div>
                    <h1 className={styles.pageTitle}>Travel Groups</h1>
                    <p className={styles.pageSubtitle}>Join communities of like-minded travelers sharing your passions.</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', borderRadius: '100px' }}>
                    <Plus size={20} /> Create Group
                </button>
            </div>

            <div className={styles.searchContainer}>
                <div style={{ position: 'relative', flexGrow: 1 }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search groups by name, destination, or interest..."
                        className={styles.searchInput}
                        style={{ paddingLeft: '2.75rem', width: '100%' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select className={styles.searchInput} style={{ width: 'auto' }}>
                    <option>All Types</option>
                    <option>Public</option>
                    <option>Private</option>
                </select>
            </div>

            <div className={styles.grid}>
                {MOCK_GROUPS.map(group => {
                    const isJoined = joinedGroups.some(g => g.id === group.id);
                    return (
                        <div key={group.id} className={styles.card}>
                            <div style={{ position: 'relative' }}>
                                <img src={group.image} alt={group.name} className={styles.cardImage} />
                                <div className={styles.badge}>
                                    {group.isPrivate ? <Shield size={14} /> : <Hash size={14} />}
                                    {group.isPrivate ? 'Private' : 'Public'}
                                </div>
                            </div>

                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{group.name}</h3>
                                <p className={styles.cardDesc}>{group.description}</p>

                                <div className={styles.cardMeta}>
                                    <div className={styles.metaItem}>
                                        <Users size={16} /> {group.members} members
                                    </div>
                                </div>

                                <button
                                    className="btn btn-outline"
                                    style={{ width: '100%' }}
                                    onClick={() => {
                                        if (!user) {
                                            alert("Please log in to join a group.");
                                            navigate('/login');
                                            return;
                                        }
                                        joinGroup({ id: group.id, name: group.name, image: group.image });
                                        alert(`Successfully joined ${group.name}!`);
                                    }}
                                    disabled={isJoined}
                                >
                                    {isJoined ? 'Joined' : (group.isPrivate ? 'Request to Join' : 'Join Group')}
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default GroupsPage;
