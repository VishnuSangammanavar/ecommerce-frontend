import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import adminProductSlice from './admin/productSlice'
import shopingProductSlice from './shoping/productSlice'

const store = configureStore({
    reducer: {
        auth: authReducer,
        adminProducts: adminProductSlice,
        shopingProducts: shopingProductSlice,
    }
})

export default store;