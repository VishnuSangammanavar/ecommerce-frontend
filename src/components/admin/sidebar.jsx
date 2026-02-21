import React, { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'

const adminSideBarMenu = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        path: '/admin/dashboard'
    },
    {
        id: 'products',
        label: 'Products',
        path: '/admin/products'
    },
    {
        id: 'orders',
        label: 'Orders',
        path: '/admin/orders'
    },
]

const MenuItems = ({setOpen}) => {

  const navigate = useNavigate();

  return <nav className='mt-8 flex flex-col gap-2'>
    {
      adminSideBarMenu.map((menuItem) => {
      return (
        <div
          key={menuItem.id}
          onClick={() => 
            navigate(menuItem.path)
            // setOpen ? () => setOpen(false) : null
          } 
          className='flex text-xl items-center gap-2 rounded-md px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer'
        >
          <span>
            {menuItem.label}
          </span>
        </div>
      )
      })
    }
  </nav>
}

const AdminSidebar = ({open, setOpen}) => {
  const navigate = useNavigate();

  return (
    <Fragment>
      {/* <Sheet open={open} onOpenChange{setOpen}>
        <SheetContent side='left' className='w-64'>
          <div className='flex flex-col h-full'>
            <SheetHeader className='boder-b'>
              <SheetTitle className='flex gap-2 mt-5 mb-4'>
                <h1 className='text-2xl font-extrabold'>Admin Panel</h1>
              </SheetTitle>
            </SheetHeader>
            <MenuItems />
          </div>
        </SheetContent>        
      </Sheet> */}
      <aside className='hidden w-64 flex-col border-r bg-background p-6 lg:flex'>
        <div onClick={() => navigate('/admin/dashboard')} className='flex items-center gap-2 cursor-pointer'>
          <h1 className='text-2xl font-extrabold'>Admin Panel</h1>
        </div>
        <MenuItems setOpen={setOpen} />
      </aside>
    </Fragment>
  )
}

export default AdminSidebar