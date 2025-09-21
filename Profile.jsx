import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function Profile(){
    const { id } = useParams();
    const [user, setUser] = useState(null);
    useEffect(()=> {
        API('/api/users/'+id).then(data => {
            if(data.user) setUser(data);
        });
    },[id]);

    if(!user) return <div className="card">Loading...</div>;
    return (
        <div>
            <div className="card">
                <h2>{user.user.username}</h2>
                <p className="meta">Joined: {new Date(user.user.createdAt).toLocaleDateString()}</p>
                <p>{user.user.bio}</p>
            </div>
            <div>
                <h3>Posts</h3>
                {user.posts.map(p => (
                    <div className="card list-item" key={p._id}>
                        <h4>{p.title}</h4>
                        <p>{p.content.slice(0,160)}...</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
