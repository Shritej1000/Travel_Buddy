import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import styles from './ChatbotOverlay.module.css';

const ChatbotOverlay = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your TravelBuddy assistant. How can I help you find your next adventure?", sender: 'bot' }
    ]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setMessages(prev => [...prev, { id: Date.now(), text: message, sender: 'user' }]);
        setMessage('');

        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "I'm a demo bot! In a real app, I'd help you find travel partners and destinations.",
                sender: 'bot'
            }]);
        }, 1000);
    };

    return (
        <div className={styles.chatbotWrapper}>
            {isOpen && (
                <div className={styles.chatbotContainer}>
                    <div className={styles.chatHeader}>
                        <div>
                            <h3 className={styles.chatTitle}>TravelBuddy Guide</h3>
                            <p className={styles.chatSubtitle}>Online</p>
                        </div>
                        <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                            <X size={20} />
                        </button>
                    </div>

                    <div className={styles.chatMessages}>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`${styles.message} ${msg.sender === 'user' ? styles.messageUser : styles.messageBot}`}
                            >
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <form className={styles.chatInputContainer} onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Ask me anything..."
                            className={styles.chatInput}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        <button type="submit" className={styles.sendBtn} disabled={!message.trim()}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}

            {!isOpen && (
                <button
                    className={styles.toggleBtn}
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Chatbot"
                >
                    <MessageCircle size={28} />
                </button>
            )}
        </div>
    );
};

export default ChatbotOverlay;
