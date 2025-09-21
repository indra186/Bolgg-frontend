import React, {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigate = useNavigate();

    const handle = async (e)=> {
        e.preventDefault();
        const res = await API('/api/auth/login', { method:'POST', body: JSON.stringify({ email, password }) });
        if(res && res.token){ localStorage.setItem('token', res.token); navigate('/'); }
        else alert(res.message || 'Login failed');
    };

    return (
        <div className="card">
            <h2>Login</h2>
            <form onSubmit={handle}>
                <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
                <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
                <button className="btn" type="submit">Login</button>
            </form>
        </div>
    );
}
