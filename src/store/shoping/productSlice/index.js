import { cretaSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    isLoading: false,
    productList: []
}

export const fetchAllProducts = createAsyncThunk('/products/fetchAllFilteredProducts', 
    async() => {
    const result = await axios.get('http://localhost:3000/api/shoping/products/getProducts');

    return result?.data;
})

const ShopingProductSlice = cretaSlice({
    name: 'shopingProducts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAllProducts.pending, (state, action) => {
            state.isLoading = true
        }).addCase(fetchAllProducts.fulfilled, (state, action) => {
            state.isLoading = false
            state.productList = action.payload.data
        }).addCase(fetchAllProducts.rejected, (state, action) => {
            state.isLoading = false
            state.productList = []
        })

    }
})

export default ShopingProductSlice.reducer;