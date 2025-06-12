import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    setUser(null);
                    setLoading(false);
                    return; // ✅ Sortie immédiate
                }

                const response = await axios.get("http://localhost:3100/api/auth/verify", {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data.success) {
                    setUser(response.data.user);
                } else {
                    setUser(null);
                    setLoading(false)
                }
            } catch (error) {
                console.error("Error verifying user:", error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("token", userData.token);

        const token = localStorage.getItem("token");
        console.log("Token from localStorage:", token);

    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// Add a response interceptor
axios.interceptors.response.use(
  (response) => {
    console.log('Response:', response); // Inspect the response
    return response;
  },
  (error) => {
    console.error('Response Error:', error); // Inspect errors
    return Promise.reject(error);
  }
);


export const useAuth = () => useContext(AuthContext);

export default AuthProvider;
