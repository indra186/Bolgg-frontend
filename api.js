const API = (path, options = {}) => {
    const base = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const headers = options.headers || {};
    const token = localStorage.getItem('token');
    if(token) headers['Authorization'] = 'Bearer ' + token;
    if(options.body && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
    return fetch(base + path, { ...options, headers }).then(async res => {
        const text = await res.text();
        try { return JSON.parse(text); } catch { return text; }
    });
};

export default API;
