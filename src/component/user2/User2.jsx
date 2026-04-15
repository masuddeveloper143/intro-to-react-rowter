import React, { useState, useEffect } from 'react';

const User2 = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // শুধু ID = 2 এর ডেটা fetch করবে
        fetch('https://jsonplaceholder.typicode.com/users/2')
            .then(res => {
                if (!res.ok) throw new Error('User not found');
                return res.json();
            })
            .then(data => {
                setUser(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <h2>Loading user ID 2...</h2>;
    }

    if (error) {
        return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
    }

    if (!user) {
        return <h2>User not found</h2>;
    }

    return (
        <div style={{ 
            padding: '30px', 
            maxWidth: '600px', 
            margin: '20px auto',
            border: '2px solid #3498db',
            borderRadius: '15px',
            backgroundColor: '#f8f9fa'
        }}>
            <h1>User ID: 2 Details</h1>
            <hr />
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
            <p><strong>Company:</strong> {user.company?.name}</p>
        </div>
    );
};

export default User2;