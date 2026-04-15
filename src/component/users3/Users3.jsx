import { Suspense, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import UserDetail2 from "../UserDetail2/UserDetail2";
import { use } from "react";

const Users3 = ({ user }) => {
    const { id, name, email, username } = user;
    const [showInfo, setShowInfo] = useState(false);
    const [VisitHome, setVisitHome] = useState(false);


    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => res.json());

    if (VisitHome) {
        return <Navigate to="/"></Navigate>
    }

    return (
        <div style={{
            border: '2px solid #e74c3c',
            borderRadius: '15px',
            padding: '15px',
            margin: '10px',
            width: '280px'
        }}>






            <h3>{name}</h3>
            <p>{email}</p>
            <p>@{username}</p>
            <Link
                to={`/user/${id}`}
                style={{ color: 'blue', textDecoration: 'underline' }}
            >
                Show Details →
            </Link>
            <button onClick={() => setShowInfo(!showInfo)}> {showInfo ? 'Hide' : 'show'} info</button>

            {
                showInfo && <Suspense fallback={<span>loading</span>}>

                    <UserDetail2 userPromise={userPromise}></UserDetail2>
                </Suspense>
            }


            <button onClick={() => setVisitHome(true)}>Visit Honme</button>
        </div>
    );
};

export default Users3;