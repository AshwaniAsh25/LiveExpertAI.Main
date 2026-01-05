import api from './api';

const AuthService = {
    // Student Registration
    registerStudent: async (data) => {
        const response = await api.post('/student/register', data);
        return response.data;
    },

    // Student Login
    loginStudent: async (email, password) => {
        const response = await api.post('/student/login', { email, password });
        if (response.data.data.token) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
        }
        return response.data;
    },

    // Tutor Registration
    registerTutor: async (data) => {
        const response = await api.post('/tutor/register', data);
        return response.data;
    },

    // Tutor Login
    loginTutor: async (email, password) => {
        const response = await api.post('/tutor/login', { email, password });
        if (response.data.data.token) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user)); // Assuming user object is returned
        }
        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Optional: Call logout endpoint if needed
        // api.post('/student/logout'); 
    },

    // Get current user
    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('user'));
    },

    // Get token
    getToken: () => {
        return localStorage.getItem('token');
    },

    // Check if authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};

export default AuthService;
