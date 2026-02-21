import React, { useState, useEffect, use } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './components/auth/layout';
import AuthLogin from './pages/auth/Login';
import AuthRegister from './pages/auth/Signup';
import Adminlayout from './components/admin/layout';
import AdminDashboard from './pages/admin/dashboard';
import AdminProducts from './pages/admin/products';
import AdminOrders from './pages/admin/orders';
import ShopingLayout from './components/shoping/layout';
import NotFound from './pages/not-found';
import ShopingHome from './pages/shoping/home';
import ShopingCheckout from './pages/shoping/checkout';
import ShopingAccount from './pages/shoping/account';
import ShopingListing from './pages/shoping/listing';
import CheckAuth from './components/common/checkAuth';
import UnauthPage from './pages/unauth-page';
// import { checkAuth } from './store/authSlice';
// import { useSelector } from 'react-redux';
// import { useDispatch } from 'react-redux';

const App = () => {
  
  // const {isAuthenticated, isLoading, user} = useSelector(state => state.auth);
  // const dispath = useDispatch();

  // useEffect(() => {
  //   dispath(checkAuth())
  // }, [dispath])

  // if(isLoading) return <div>Loading... skeleton</div>
  

  //---------------------------------------------
  // For only testing remove it after wards
  const isAuthenticated = true
  const user = {
    userName: "Vishnu",
    email: "vishnu@gmail.com",
    role: 'user'
  }
  //---------------------------------------------

  return (
   <div className='flex flex-col overflow-hidden bg-white'>
      <Routes>
        <Route path='/auth' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AuthLayout />
          </CheckAuth>
        }>
          <Route path='login' element={<AuthLogin />} />
          <Route path='register' element={<AuthRegister />} />
        </Route>
        <Route path='/admin' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <Adminlayout />
          </CheckAuth>
        }>
          <Route path='dashboard' element={<AdminDashboard />} />
          <Route path='products' element={<AdminProducts />} />
          <Route path='orders' element={<AdminOrders />} />
        </Route>
        <Route path='/shoping' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <ShopingLayout />
          </CheckAuth>
        }>
          <Route path='home' element={<ShopingHome />} />
          <Route path='listing' element={<ShopingListing />} />
          <Route path='checkout' element={<ShopingCheckout />} />
          <Route path='account' element={<ShopingAccount />} />
        </Route>
        <Route path='*' element={<NotFound />} />
        <Route path='/unauth-page' element={<UnauthPage />} />
      </Routes>
   </div>
  );
};

export default App;