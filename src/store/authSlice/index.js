// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
    isAuthenticated: false,
    isLoading: true,
    user: null
}

export const registerUser = createAsyncThunk('/auth/register', 
    async(formData) => {
        const reponse = await axios.post('http://localhost:3000/api/auth/register', formData,
            {
                withCredentials: true,
            }
        );

        return reponse.data;
    }
)

export const loginUser = createAsyncThunk('/auth/login', 
    async(formData) => {
        const reponse = await axios.post('http://localhost:3000/api/auth/login', formData,
            {
                withCredentials: true,
            }
        );

        return reponse.data;
    }
)

export const logoutUser = createAsyncThunk('/auth/logout', 
    async() => {
        const reponse = await axios.post('http://localhost:3000/api/auth/logout', {},
            {
                withCredentials: true,
            }
        );

        return reponse.data;
    }
)

export const checkAuth = createAsyncThunk('/auth/checkauth', 
    async() => {
        const reponse = await axios.get('http://localhost:3000/api/auth/checkauth',
            {
                withCredentials: true,
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
                    //  Expires: '0'
                }
            }
        );

        return reponse.data;
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {},
    },
    extraReducers: (builder) => {
        builder.addCase(registerUser.pending, (state) => {
            state.isLoading = true
        }).addCase(registerUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.isAuthenticated = false;
        }).addCase(registerUser.rejected, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.isAuthenticated = false;
        }).addCase(loginUser.pending, (state) => {
            state.isLoading = true
        }).addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload.sussess ? action.payload.user : null;
            state.isAuthenticated = action.payload.sussess;
        }).addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.isAuthenticated = false;
        }).addCase(checkAuth.pending, (state) => {
            state.isLoading = true
        }).addCase(checkAuth.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload.sussess ? action.payload.user : null;
            state.isAuthenticated = action.payload.sussess;
        }).addCase(checkAuth.rejected, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.isAuthenticated = false;
        }).addCase(logoutUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.isAuthenticated = false;
        })
    }
})

export const { setUser } = authSlice.actions;
export default authSlice.reducer;