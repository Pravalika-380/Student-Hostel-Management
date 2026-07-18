import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './useAuth';

export const useAxios = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { token } = useAuth();

    const api = axios.create({
        baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });

    const request = async (config) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api(config);
            return response.data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { request, loading, error };
};

export default useAxios;