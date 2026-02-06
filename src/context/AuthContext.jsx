"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('skillora_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('skillora_users') || '[]');
                const foundUser = users.find(u => u.email === email && u.password === password);

                if (foundUser) {
                    const { password: _, ...userSansPassword } = foundUser;
                    setUser(userSansPassword);
                    localStorage.setItem('skillora_user', JSON.stringify(userSansPassword));
                    resolve(userSansPassword);
                } else {
                    reject(new Error('Invalid email or password'));
                }
            }, 1000);
        });
    };

    const register = async (name, email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('skillora_users') || '[]');
                if (users.find(u => u.email === email)) {
                    reject(new Error('Email already exists'));
                    return;
                }

                const newUser = { id: Date.now(), name, email, password, enrolled: [] };
                users.push(newUser);
                localStorage.setItem('skillora_users', JSON.stringify(users));

                const { password: _, ...userSansPassword } = newUser;
                setUser(userSansPassword);
                localStorage.setItem('skillora_user', JSON.stringify(userSansPassword));
                resolve(userSansPassword);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('skillora_user');
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
