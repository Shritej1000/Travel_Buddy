import { Link, useNavigate } from 'react-router-dom';
import { PlaneTakeoff, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link to="/" className={styles.logo}>
                    <PlaneTakeoff size={28} className={styles.logoIcon} />
                    <span>TravelBuddy</span>
                </Link>

                <div className={styles.desktopMenu}>
                    <Link to="/matches" className={styles.navLink}>Find Partners</Link>
                    <Link to="/groups" className={styles.navLink}>Groups</Link>
                    <Link to="/trips" className={styles.navLink}>Trips</Link>
                    <Link to="/chat" className={styles.navLink}>Chat</Link>

                    <div className={styles.authActions}>
                        {user ? (
                            <>
                                <Link to="/profile" className={styles.profileLink}>
                                    <img src={user.avatar} alt="Avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', objectFit: 'cover' }} />
                                    <span style={{ marginLeft: '0.5rem', fontWeight: 600 }}>{user.name.split(' ')[0]}</span>
                                </Link>
                                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 0.6rem' }} title="Logout">
                                    <LogOut size={18} />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-outline">Login</Link>
                                <Link to="/register" className="btn btn-primary">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>

                <button
                    className={styles.mobileMenuBtn}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {isMenuOpen && (
                <div className={styles.mobileMenu}>
                    <Link to="/matches" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Find Partners</Link>
                    <Link to="/groups" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Groups</Link>
                    <Link to="/trips" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Trips</Link>
                    <Link to="/chat" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Chat</Link>
                    <hr className={styles.divider} />
                    {user ? (
                        <>
                            <Link to="/profile" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>My Profile</Link>
                            <button onClick={handleLogout} className={styles.navLink} style={{ textAlign: 'left', color: 'var(--error-color)' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Login</Link>
                            <Link to="/register" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
