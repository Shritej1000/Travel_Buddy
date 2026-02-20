import { useState, useRef, useEffect } from 'react';
import { Search, Phone, Video, Info, Paperclip, Send, Image as ImageIcon } from 'lucide-react';
import styles from './ChatPage.module.css';
import { useAuth } from '../context/AuthContext';
import { MOCK_PARTNERS } from '../data/mockData';

const MOCK_MESSAGES = {
    1: [
        { id: 1, text: "Hey! Did you book the flights to Japan yet?", sender: "received", time: "10:30 AM" },
        { id: 2, text: "Not yet, I'm waiting to see if prices drop this weekend.", sender: "sent", time: "10:35 AM" },
        { id: 3, text: "Okay let me know! I found a great hostel in Kyoto we could stay at.", sender: "received", time: "10:42 AM" }
    ],
    2: [
        { id: 1, text: "Hey there! Still looking for a buddy for Patagonia?", sender: "sent", time: "Yesterday" },
        { id: 2, text: "Yes! Are you planning to do the W-Trek?", sender: "received", time: "Yesterday" }
    ],
    3: [
        { id: 1, text: "Do you have any recommendations for coworking spaces in Bali?", sender: "sent", time: "Monday" },
        { id: 2, text: "Definitely check out Dojo in Canggu!", sender: "received", time: "Monday" }
    ],
    4: [
        { id: 1, text: "Hi! I saw you are heading to the Alps.", sender: "received", time: "Last week" }
    ]
};

const ChatPage = () => {
    const [message, setMessage] = useState('');
    const { connectedPartners, user } = useAuth();

    // Use connected partners if available, otherwise just show all mock partners as "available partners" to chat with
    const availablePartners = connectedPartners.length > 0 ? connectedPartners : MOCK_PARTNERS;

    const [activePartnerId, setActivePartnerId] = useState(availablePartners[0]?.id || 1);
    const [chatHistory, setChatHistory] = useState<Record<number, any[]>>(MOCK_MESSAGES);
    const scrollRef = useRef<HTMLDivElement>(null);

    const activePartner = availablePartners.find(p => p.id === activePartnerId) || MOCK_PARTNERS.find(p => p.id === activePartnerId);
    const activeMessages = chatHistory[activePartnerId] || [];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [activeMessages]);

    const handleSendMessage = () => {
        if (!message.trim()) return;

        const newMessage = {
            id: Date.now(),
            text: message,
            sender: "sent",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setChatHistory(prev => ({
            ...prev,
            [activePartnerId]: [...(prev[activePartnerId] || []), newMessage]
        }));

        setMessage('');
    };

    return (
        <div className={styles.chatContainer}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h1 className={styles.sidebarTitle}>Messages</h1>
                    <div className={styles.searchWrapper}>
                        <Search size={18} className={styles.searchIcon} />
                        <input type="text" placeholder="Search chats..." className={styles.searchInput} />
                    </div>
                </div>

                <div className={styles.conversationList}>
                    {availablePartners.map(partner => (
                        <div
                            key={partner.id}
                            className={`${styles.conversationItem} ${partner.id === activePartnerId ? styles.active : ''}`}
                            onClick={() => setActivePartnerId(partner.id)}
                        >
                            <img src={partner.image} alt={partner.name} className={styles.avatar} />
                            <div className={styles.convoDetails}>
                                <div className={styles.convoHeader}>
                                    <span className={styles.convoName}>{partner.name}</span>
                                </div>
                                <p className={styles.convoPreview}>
                                    {chatHistory[partner.id]?.slice(-1)[0]?.text || "Start a conversation!"}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </aside>

            <main className={styles.chatArea}>
                {activePartner ? (
                    <>
                        <div className={styles.chatHeader}>
                            <div className={styles.chatUserInfo}>
                                <img src={activePartner.image} alt="User Avatar" className={styles.avatar} style={{ width: '40px', height: '40px' }} />
                                <div>
                                    <div className={styles.chatUserName}>{activePartner.name}</div>
                                    <div className={styles.chatUserStatus}>Online</div>
                                </div>
                            </div>

                            <div className={styles.headerActions}>
                                <button className={`btn ${styles.actionBtn}`}><Phone size={20} /></button>
                                <button className={`btn ${styles.actionBtn}`}><Video size={20} /></button>
                                <button className={`btn ${styles.actionBtn}`}><Info size={20} /></button>
                            </div>
                        </div>

                        <div className={styles.messagesContainer} ref={scrollRef}>
                            {activeMessages.length === 0 ? (
                                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
                                    Say hello to {activePartner.name}!
                                </div>
                            ) : (
                                activeMessages.map(msg => (
                                    <div key={msg.id} className={`${styles.message} ${styles[msg.sender]}`}>
                                        {msg.text}
                                        <span className={styles.messageTime}>{msg.time}</span>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className={styles.chatInputArea}>
                            <button className={`btn ${styles.attachBtn}`}><Paperclip size={24} /></button>
                            <button className={`btn ${styles.attachBtn}`}><ImageIcon size={24} /></button>

                            <input
                                type="text"
                                placeholder={user ? "Type a message..." : "Please login to chat"}
                                className={styles.messageInput}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                disabled={!user}
                            />

                            <button className={`btn ${styles.sendBtn}`} onClick={handleSendMessage} disabled={!user}>
                                <Send size={20} style={{ marginLeft: '-2px' }} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
                        Select a conversation to start chatting
                    </div>
                )}
            </main>
        </div>
    );
};

export default ChatPage;
