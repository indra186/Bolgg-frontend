import React, {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
    const [username, setUsername] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigate = useNavigate();

    const handle = async (e)=> {
        e.preventDefault();
        const res = await API('/api/auth/register', { method:'POST', body: JSON.stringify({ username, email, password }) });
        if(res && res.token){ localStorage.setItem('token', res.token); navigate('/'); }
        else alert(res.message || 'Register failed');
    };

    return (
        <div className="card">
            <h2>Register</h2>
            <form onSubmit={handle}>
                <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} /></label>
                <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
                <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
                <button className="btn" type="submit">Create account</button>
            </form>
        </div>
    );
}
