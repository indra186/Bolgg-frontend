import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import PostDetails from './pages/PostDetails';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import CreatePost from './pages/CreatePost';

function App(){
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const handleLogout = ()=> {
        localStorage.removeItem('token');
        navigate('/login');
    };
    return (
        <div className="app">
            <nav className="nav">
                <Link to="/" className="brand">Blogify</Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    {token ? (
                        <>
                            <Link to="/create">Create</Link>
                            <button className="link-button" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    )}
                </div>
            </nav>
            <main className="container">
                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/post/:id" element={<PostDetails/>} />
                    <Route path="/user/:id" element={<Profile/>} />
                    <Route path="/login" element={<Login/>} />
                    <Route path="/register" element={<Register/>} />
                    <Route path="/create" element={<CreatePost/>} />
                </Routes>
            </main>
            <footer className="footer">Made with ♥ — Blogging Platform</footer>
        </div>
    );
}

export default App;
