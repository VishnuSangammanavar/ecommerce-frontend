import { cretaSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
    isLoading: false,
    productList: []
}

export const addNewProduct = createAsyncThunk('/products/addnewproduct', 
    async(formData) => {
    const result = await axios.post('http://localhost:3000/api/admin/products/addProduct', formData,
        {
            headers: {
                'Content-Type': 'application/json'
            },
        }
    );

    return result?.data;
})

export const fetchAllProducts = createAsyncThunk('/products/fetchAllProducts', 
    async() => {
    const result = await axios.get('http://localhost:3000/api/admin/products/fetchAllProducts');

    return result?.data;
})

export const editProduct = createAsyncThunk('/products/editProduct', 
    async({formData, id}) => {
    const result = await axios.put(`http://localhost:3000/api/admin/products/editProduct/${id}`, formData,
        {
            headers: {
                'Content-Type': 'application/json'
            },
        }
    );

    return result?.data;
})

export const deleteProduct = createAsyncThunk('/products/deleteProduct', 
    async(id) => {
    const result = await axios.delete(`http://localhost:3000/api/admin/products/deleteProduct/${id}`);

    return result?.data;
})

const AdminProductSlice = cretaSlice({
    name: 'adminProducts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAllProducts.pending, (state) => {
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

export default AdminProductSlice.reducer;