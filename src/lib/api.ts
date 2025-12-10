const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getToken = () => localStorage.getItem('auth_token');

// Helper function for API requests
async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getToken();

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || 'Request failed');
    }

    return response.json();
}

// Auth API
export const authApi = {
    signUp: async (email: string, password: string, name: string) => {
        const data = await apiRequest<{ user: { id: string; email: string; name: string }; token: string }>(
            '/auth/signup',
            {
                method: 'POST',
                body: JSON.stringify({ email, password, name }),
            }
        );
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return data;
    },

    signIn: async (email: string, password: string) => {
        const data = await apiRequest<{ user: { id: string; email: string; name: string }; token: string }>(
            '/auth/signin',
            {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            }
        );
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return data;
    },

    signOut: () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    },

    getMe: async () => {
        return apiRequest<{ user: { id: string; email: string; name: string } }>('/auth/me');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    isAuthenticated: () => {
        return !!getToken();
    },
};

// Interview types
export interface Interview {
    id: string;
    position: string;
    description: string;
    experience: number;
    userId: string;
    techStack: string;
    questions: { question: string; answer: string }[];
    createdAt: string;
    updatedAt: string;
}

export interface UserAnswer {
    id: string;
    mockIdRef: string;
    question: string;
    correct_ans: string;
    user_ans: string;
    feedback: string;
    rating: number;
    userId: string;
    createdAt: string;
}

// Interviews API
export const interviewsApi = {
    getAll: async () => {
        return apiRequest<Interview[]>('/interviews');
    },

    getById: async (id: string) => {
        return apiRequest<Interview>(`/interviews/${id}`);
    },

    create: async (data: {
        position: string;
        description: string;
        experience: number;
        techStack: string;
    }) => {
        return apiRequest<Interview>('/interviews', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    update: async (
        id: string,
        data: {
            position: string;
            description: string;
            experience: number;
            techStack: string;
        }
    ) => {
        return apiRequest<Interview>(`/interviews/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    delete: async (id: string) => {
        return apiRequest<{ success: boolean }>(`/interviews/${id}`, {
            method: 'DELETE',
        });
    },
};

// Answers API
export const answersApi = {
    getByInterviewId: async (interviewId: string) => {
        return apiRequest<UserAnswer[]>(`/answers/${interviewId}`);
    },

    evaluate: async (question: string, correctAnswer: string, userAnswer: string) => {
        return apiRequest<{ ratings: number; feedback: string }>('/answers/evaluate', {
            method: 'POST',
            body: JSON.stringify({ question, correctAnswer, userAnswer }),
        });
    },

    save: async (data: {
        mockIdRef: string;
        question: string;
        correct_ans: string;
        user_ans: string;
        feedback: string;
        rating: number;
    }) => {
        return apiRequest<UserAnswer>('/answers', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
