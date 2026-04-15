import { useLoaderData } from 'react-router-dom';
import Users3 from '../users3/Users3';


const Users = () => {

    const users = useLoaderData();        // ← variable name ঠিক করা হয়েছে

    return (
        <div>
            <h1>This is Users Page</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                {users.map(user => (
                    <Users3 key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
};

export default Users;