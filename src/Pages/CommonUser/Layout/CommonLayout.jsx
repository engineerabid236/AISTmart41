import React from 'react';
import Navbar from '../../../components/CommonUsers/Shared/Navbar';
import { Outlet } from 'react-router';

const CommonLayout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
        </div>
    );
};

export default CommonLayout;