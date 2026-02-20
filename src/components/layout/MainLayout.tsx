import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import ChatbotOverlay from '../common/ChatbotOverlay';
import styles from './MainLayout.module.css';

const MainLayout = () => {
    return (
        <div className={styles.layoutWrapper}>
            <Navbar />
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <ChatbotOverlay />
        </div>
    );
};

export default MainLayout;
