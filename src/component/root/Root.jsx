import React from 'react';
import Header from '../header/Header';
import { Outlet, useNavigation } from 'react-router-dom';
import Footer from '../footer/Footer';
import SideBar from '../sitebar/SideBar';
import './Root.css';

const Root = () => {

    const navigation = useNavigation(); // ✅ add this

    return (
        <div>
            <Header />
            <div className='root-main'>
                <SideBar />

                {
                    navigation.state === "loading" &&
                    <span>Loading...</span>
                }

                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default Root;