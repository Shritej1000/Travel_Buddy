import { Search, MapPin, Calendar, Users, ShieldCheck, MessageCircle } from 'lucide-react';
import styles from './LandingPage.module.css';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className={styles.landingContainer}>
            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={`container ${styles.heroContent}`}>
                    <h1 className={styles.heroTitle}>
                        Find Your Perfect <span>Travel Buddy</span>
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Connect with like-minded travelers, join exciting groups, and share unforgettable experiences across the globe.
                    </p>

                    <div className={styles.searchConsole}>
                        <div className={styles.searchInput}>
                            <MapPin className={styles.searchIcon} />
                            <input type="text" placeholder="Where do you want to go?" />
                        </div>
                        <div className={styles.searchInput}>
                            <Calendar className={styles.searchIcon} />
                            <input type="text" placeholder="When?" />
                        </div>
                        <button className={`btn btn-primary ${styles.searchBtn}`}>
                            <Search size={20} />
                            Search Partners
                        </button>
                    </div>
                </div>
                <div className={styles.heroBackground}></div>
            </section>

            {/* Features Section */}
            <section className={`container ${styles.featuresSection}`}>
                <h2 className={styles.sectionTitle}>Why Choose TravelBuddy?</h2>
                <div className={styles.featuresGrid}>
                    <div className="card">
                        <div className={styles.featureIconWrapper}>
                            <Users className={styles.featureIcon} />
                        </div>
                        <h3>Smart Matching</h3>
                        <p>Find partners based on destination, age, gender, interests, and budget preferences.</p>
                    </div>
                    <div className="card">
                        <div className={styles.featureIconWrapper}>
                            <ShieldCheck className={styles.featureIcon} />
                        </div>
                        <h3>Safe & Secure</h3>
                        <p>Verified profiles, encrypted personal data, and a robust reporting system keep you safe.</p>
                    </div>
                    <div className="card">
                        <div className={styles.featureIconWrapper}>
                            <MessageCircle className={styles.featureIcon} />
                        </div>
                        <h3>Real-Time Chat</h3>
                        <p>Connect instantly with potential travel buddies or join exciting group discussions.</p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className={styles.ctaSection}>
                <div className="container text-center">
                    <h2 className={styles.ctaTitle}>Ready to start your journey?</h2>
                    <p className={styles.ctaSubtitle}>Join thousands of travelers waiting to meet you.</p>
                    <Link to="/register" className={`btn btn-primary ${styles.ctaBtn}`}>Create Your Free Account</Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
