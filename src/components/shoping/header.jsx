import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {LogOut, ShoppingCart, User} from 'lucide-react'
// import { useDispatch, useSelector } from 'react-redux';
// import { logoutUser } from '../../store/authSlice';
import { shopingViewHeaderMenuItems } from '../../config/index'

const MenuItems = () => {
  return (
    <nav className='flex flex-col mb-3 lg:mb-0 lg:items-center lg:flex-row gap-6'>
      {
        shopingViewHeaderMenuItems.map((menuItem) => {
            return (
              <Link key={menuItem.id} to={menuItem.path} className='text-sm font-medium'>{menuItem.label}</Link>
            )
        })
      }
    </nav>
  )
}

const HeaderRightContent = () => {

  // const { user} useSelector(state => state.auth)

  const navigate = useNavigate()
  // const dispatch = useDispatch()

  const handleLogout = () => {
    // dispatch(logoutUser())
  }

  // ---------------------------------
  const user = {
    userName: "Vishnu Sangammanavar",
    email: "vishnu@gmail.com",
    role: 'user'
  }
  // ---------------------------------

  return (
    <div className='flex flex-col gap-4 lg:items-center lg:flex-row'>
      <button>
        <ShoppingCart />
        <span className='sr-only'>User cart</span>
      </button>
      {/* <DropDown>
        <DropdownMenuTrigger asChild>
          <Avatar className='bg-black'>
            <AvatarFallback className='bg-black tex-white font-extrabold'>{user?.userName[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent side='right' className='w-56'>
          <DropdownMenuLabel>Logged in as {user?.userName}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuLabel onClick={() => navigate('/shoping/account')}>
            <User className='mr-2 h-4 w-4' />
            Account
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuLabel onClick={handleLogout}>
            <LogOut className='mr-2 h-4 w-4' />
            Logout
          </DropdownMenuLabel>
        </DropdownMenuContent>
      </DropDown> */}
    </div>
  )
}

const ShopingHeader = () => {

  // const { isAuthenticated } useSelector(state => state.auth)

  // ---------------------------------
  // remove it just for testing
  const isAuthenticated = true
  // ---------------------------------

  return (
    <header className='sticky top-0 z-40 w-full border-b bg-background'>
      <div className='flex h-16 items-center justify-between px-4 md:px-6'>
        <Link to='/shoping/home' className='flex items-center gap-2'>
          <span className='font-bold'>Ecommerce</span>
        </Link>
        {/* <Sheet>
          <SheetTrigger asChild>
            <button>
              <span className='sr-only'>Toggle header mean</span>
            </button>
          </SheetTrigger>
          <SheetContent side='left' className='w-full max-w-xs'>
            <MenuItems />
            <HeaderRightContent />
          </SheetContent>
        </Sheet> */}
        <div className='hidden lg:block'>
          <MenuItems />
        </div>
        {
          isAuthenticated ? (
            <div className='hidden lg:block'>
              <HeaderRightContent />
            </div>
          ) : null
        }
      </div>
    </header>
  )
}

export default ShopingHeader