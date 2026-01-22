import React from 'react';
import Register from './Register/Register';
import Login from './Login/Login';
import Home from './Home/Home';

const MainLayout = () => {
    return(
        <div>
            <Login/>
            <Register/>
            <Home/>
        </div>
    )
}

export default MainLayout;