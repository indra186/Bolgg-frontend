import React, {useEffect, useState} from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
    const [posts, setPosts] = useState([]);
    useEffect(()=> {
        API('/api/posts').then(data => setPosts(Array.isArray(data) ? data : []));
    },[]);
    return (
        <div className="grid">
            <div>
                <div className="card">
                    <h2>Recent posts</h2>
                </div>
                {posts.map(p => (
                    <div key={p._id} className="card list-item">
                        <Link to={'/post/'+p._id} className="post-link">
                            <h3 className="post-title">{p.title}</h3>
                        </Link>
                        <div className="meta">by <Link to={'/user/'+p.author._id}>{p.author.username}</Link> · {new Date(p.createdAt).toLocaleString()}</div>
                        <p>{p.content.slice(0, 180)}{p.content.length>180?'...':''}</p>
                    </div>
                ))}
            </div>
            <aside className="sidebar">
                <div className="card">
                    <h3>About</h3>
                    <p>Simple blogging platform demo. Create an account, write posts and comment.</p>
                </div>
            </aside>
        </div>
    );
}
