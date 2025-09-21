import React, {useEffect, useState} from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../api';

export default function PostDetails(){
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const navigate = useNavigate();

    useEffect(()=> {
        API('/api/posts/'+id).then(data => {
            if(data.post){ setPost(data.post); setComments(data.comments || []); }
        });
    },[id]);

    const handleComment = async ()=> {
        if(!commentText) return;
        const res = await API('/api/posts/'+id+'/comments', { method:'POST', body: JSON.stringify({ content: commentText })});
        if(res && res._id){ setComments(prev => [...prev, res]); setCommentText(''); }
        else if(res && res.message && res.message.toLowerCase().includes('token')){ navigate('/login'); }
    };

    const handleDeletePost = async ()=> {
        if(!confirm('Delete post?')) return;
        const res = await API('/api/posts/'+id, { method: 'DELETE' });
        if(res && res.message){ navigate('/'); }
    };

    return (
        <div>
            {!post ? <div className="card">Loading...</div> : (
                <>
                    <div className="card">
                        <h2>{post.title}</h2>
                        <div className="meta">by <Link to={'/user/'+post.author._id}>{post.author.username}</Link> · {new Date(post.createdAt).toLocaleString()}</div>
                        <p style={{whiteSpace:'pre-wrap'}}>{post.content}</p>
                        <div style={{marginTop:8}}>
                            <Link to={'/user/'+post.author._id} className="btn" style={{textDecoration:'none',display:'inline-block',marginRight:8}}>View Author</Link>
                            <button className="btn" onClick={handleDeletePost} style={{background:'#ef4444'}}>Delete Post</button>
                        </div>
                    </div>

                    <div className="card">
                        <h3>Comments</h3>
                        {comments.map(c => (
                            <div key={c._id} style={{padding:8,borderBottom:'1px solid #f0f0f0'}}>
                                <div className="meta"><Link to={'/user/'+c.author._id}>{c.author.username}</Link> · {new Date(c.createdAt).toLocaleString()}</div>
                                <p style={{margin:6}}>{c.content}</p>
                            </div>
                        ))}
                        <div style={{marginTop:8}}>
                            <textarea rows="3" value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Write a comment"></textarea>
                            <button className="btn" onClick={handleComment} style={{marginTop:8}}>Add Comment</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
