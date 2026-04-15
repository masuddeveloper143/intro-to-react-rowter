import React, { use } from 'react';

const UserDetail2 = ({ userPromise }) => {
    const { name, username } = use(userPromise)
    return (
        <div>
            <p><small>user name: {username}</small></p>
            <p> Name:{name}</p>
        </div>
    );
};

export default UserDetail2;