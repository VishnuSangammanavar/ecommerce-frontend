import React from 'react'
import { Outlet } from 'react-router-dom'
import ShopingHeader from './header'

const ShopingLayout = () => {
  return (
    <div className='flex flex-col bg-white overflow-hidden'>
        {/* comman header */}
        <ShopingHeader />
        <main className='flex flex-col w-full'>
            <Outlet />
        </main>
    </div>
  )
}

export default ShopingLayout