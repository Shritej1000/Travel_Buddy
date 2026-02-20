import React, { createContext, useState } from "react";
import type { ReactNode } from "react";

export type User = {
    id: string;
    name: string;
    email: string;
    avatar: string;
    location: string;
    bio: string;
};

export type Group = {
    id: number;
    name: string;
    image: string;
};

export type Partner = {
    id: number;
    name: string;
    image: string;
};

interface AuthContextType {
    user: User | null;
    joinedGroups: Group[];
    connectedPartners: Partner[];
    login: (email: string) => void;
    logout: () => void;
    joinGroup: (group: Group) => void;
    connectPartner: (partner: Partner) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [joinedGroups, setJoinedGroups] = useState<Group[]>([]);
    const [connectedPartners, setConnectedPartners] = useState<Partner[]>([]);

    const login = (email: string) => {
        // Generate a formatted name from email (e.g., john.doe@example.com -> John Doe)
        const namePart = email.split('@')[0];
        const formattedName = namePart.split('.').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        setUser({
            id: Math.random().toString(36).substr(2, 9),
            name: formattedName || 'Traveler',
            email: email,
            // Random profile picture based on name
            avatar: `https://ui-avatars.com/api/?name=${formattedName}&background=0d9488&color=fff&size=150`,
            location: 'Earth, Milky Way',
            bio: `Hi! I'm ${formattedName}. I love discovering new places, understanding different cultures, and trying out local food. Always looking for the next adventure!`
        });
    };

    const logout = () => {
        setUser(null);
        setJoinedGroups([]);
        setConnectedPartners([]);
    };

    const joinGroup = (group: Group) => {
        if (!joinedGroups.find(g => g.id === group.id)) {
            setJoinedGroups([...joinedGroups, group]);
        }
    };

    const connectPartner = (partner: Partner) => {
        if (!connectedPartners.find(p => p.id === partner.id)) {
            setConnectedPartners([...connectedPartners, partner]);
        }
    };

    return (
        <AuthContext.Provider value={{ user, joinedGroups, connectedPartners, login, logout, joinGroup, connectPartner }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
