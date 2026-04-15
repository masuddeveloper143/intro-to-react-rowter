import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Post = ({ post }) => {
    const { id, title } = post;

    const navigate = useNavigate();
    const handleNavigate = () => {
        navigate('/Laptop')
    }
    return (
        <div style={{ border: '2px solid red' }}>
            <h3>{title}</h3>
            <Link to={`/posts/${id}`}>
                <button>Show detail</button>
            </Link>

            <button onClick={handleNavigate}>Show detail1:{id}</button>

        </div>
    );
};

export default Post;