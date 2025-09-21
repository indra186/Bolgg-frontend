import React, {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreatePost(){
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handle = async (e)=> {
        e.preventDefault();
        const res = await API('/api/posts', { method: 'POST', body: JSON.stringify({ title, content, tags: [] }) });
        if(res && res._id) navigate('/post/'+res._id);
        else alert(res.message || 'Could not create post');
    };

    return (
        <div className="card">
            <h2>Create Post</h2>
            <form onSubmit={handle}>
                <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
                <label>Content<textarea rows="8" value={content} onChange={e=>setContent(e.target.value)} /></label>
                <button className="btn" type="submit">Publish</button>
            </form>
        </div>
    );
}
