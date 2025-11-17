import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../CommonUsers/Shared/Navbar';

const AdminLayout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
        </div>
    );
};

export default AdminLayout;