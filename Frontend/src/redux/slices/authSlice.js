import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../utils/axiosInstance'
import toast from 'react-hot-toast'

export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchMe',
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.get('/auth/me')
            return data.user
        } catch (error) {
            localStorage.removeItem('ltm_token')
            return rejectWithValue(error.response?.data?.error || 'Session expired')
        }
    }
)

export const registerUser = createAsyncThunk(
    'auth/register',
    async (userData, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.post('/auth/register', userData)
            localStorage.setItem('ltm_token', data.token)
            toast.success(data.message || 'Welcome to Lifetime Memory! 💍')
            return data
        } catch (error) {
            const msg =
                error.response?.data?.errors?.[0]?.msg ||
                error.response?.data?.error ||
                'Registration failed. Please try again.'
            toast.error(msg)
            return rejectWithValue(msg)
        }
    }
)

export const loginUser = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.post('/auth/login', credentials)
            localStorage.setItem('ltm_token', data.token)
            toast.success(data.message || `Welcome back! 💍`)
            return data
        } catch (error) {
            const msg = error.response?.data?.error || 'Login failed. Check your credentials.'
            toast.error(msg)
            return rejectWithValue(msg)
        }
    }
)

export const updateProfile = createAsyncThunk(
    'auth/updateProfile',
    async (profileData, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.put('/user/profile', profileData)
            toast.success('Profile updated successfully!')
            return data.user
        } catch (error) {
            const msg = error.response?.data?.error || 'Failed to update profile.'
            toast.error(msg)
            return rejectWithValue(msg)
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        token: localStorage.getItem('ltm_token'),
        isAuthenticated: false,
        loading: false,
        initialLoading: true,
        error: null,
    },
    reducers: {
        logout: (state) => {
            state.user = null
            state.token = null
            state.isAuthenticated = false
            state.error = null
            localStorage.removeItem('ltm_token')
            toast.success('Logged out. See you soon! 👋')
        },
        clearError: (state) => {
            state.error = null
        },
        setInitialLoadingDone: (state) => {
            state.initialLoading = false
        },
    },
    extraReducers: (builder) => {
        // fetchCurrentUser
        builder
            .addCase(fetchCurrentUser.pending, (state) => { state.initialLoading = true })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.user = action.payload
                state.isAuthenticated = true
                state.initialLoading = false
                state.error = null
            })
            .addCase(fetchCurrentUser.rejected, (state) => {
                state.user = null
                state.isAuthenticated = false
                state.initialLoading = false
                state.token = null
            })

        // registerUser
        builder
            .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload.user
                state.token = action.payload.token
                state.isAuthenticated = true
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

        // loginUser
        builder
            .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload.user
                state.token = action.payload.token
                state.isAuthenticated = true
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

        // updateProfile
        builder
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.user = action.payload
            })
    },
})

export const { logout, clearError, setInitialLoadingDone } = authSlice.actions
export default authSlice.reducer