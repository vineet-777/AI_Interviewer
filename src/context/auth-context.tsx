import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '@/lib/api';

interface User {
    id: string;
    email: string;
    name: string;
}

interface AuthContextType {
    user: User | null;
    isLoaded: boolean;
    isSignedIn: boolean;
    userId: string | null;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string, name: string) => Promise<void>;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Check for existing auth on mount
        const existingUser = authApi.getCurrentUser();
        if (existingUser && authApi.isAuthenticated()) {
            setUser(existingUser);
        }
        setIsLoaded(true);
    }, []);

    const signIn = async (email: string, password: string) => {
        const { user } = await authApi.signIn(email, password);
        setUser(user);
    };

    const signUp = async (email: string, password: string, name: string) => {
        const { user } = await authApi.signUp(email, password, name);
        setUser(user);
    };

    const signOut = () => {
        authApi.signOut();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoaded,
                isSignedIn: !!user,
                userId: user?.id || null,
                signIn,
                signUp,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
