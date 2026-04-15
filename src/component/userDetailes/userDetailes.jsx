import { useLoaderData, useParams } from 'react-router-dom';

const UserDetails = () => {
    const user = useLoaderData();
    const {userId} = useParams();
    console.log(userId);




    if (!user) {
        return <h2 style={{ color: 'red' }}>User not found!</h2>;
    }

    return (
        <div style={{
            padding: '30px',
            border: '2px solid #27ae60',
            borderRadius: '15px',
            maxWidth: '600px',
            margin: '20px auto',
            backgroundColor: '#f8f9fa'
        }}>
            <h1>User Details</h1>
            <h2>{user.id}</h2>
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
            <p><strong>Company:</strong> {user.company?.name || 'N/A'}</p>
        </div>
    );
};

export default UserDetails;