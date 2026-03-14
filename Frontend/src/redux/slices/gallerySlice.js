import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';

export const fetchGalleries = createAsyncThunk('gallery/fetchAll', async (filters = {}, { rejectWithValue }) => {
    try {
        const params = new URLSearchParams(filters).toString();
        const { data } = await axiosInstance.get(`/galleries?${params}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.error || 'Failed to fetch galleries');
    }
});

export const fetchGalleryById = createAsyncThunk('gallery/fetchOne', async (id, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.get(`/galleries/${id}`);
        return data.gallery;
    } catch (error) {
        return rejectWithValue(error.response?.data?.error || 'Gallery not found');
    }
});

export const createGallery = createAsyncThunk('gallery/create', async (galleryData, { rejectWithValue }) => {
    try {
        const { data } = await axiosInstance.post('/galleries', galleryData);
        toast.success('Gallery created successfully! 🎉');
        return data.gallery;
    } catch (error) {
        const msg = error.response?.data?.error || 'Failed to create gallery';
        toast.error(msg);
        return rejectWithValue(msg);
    }
});

export const deleteGallery = createAsyncThunk('gallery/delete', async (id, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/galleries/${id}`);
        toast.success('Gallery deleted.');
        return id;
    } catch (error) {
        toast.error('Failed to delete gallery.');
        return rejectWithValue(error.response?.data?.error);
    }
});

const gallerySlice = createSlice({
    name: 'gallery',
    initialState: {
        galleries: [],
        currentGallery: null,
        total: 0,
        loading: false,
        error: null,
    },
    reducers: {
        clearCurrentGallery: (state) => { state.currentGallery = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchGalleries.pending, (state) => { state.loading = true; })
            .addCase(fetchGalleries.fulfilled, (state, action) => {
                state.loading = false;
                state.galleries = action.payload.galleries;
                state.total = action.payload.total;
            })
            .addCase(fetchGalleries.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchGalleryById.pending, (state) => { state.loading = true; })
            .addCase(fetchGalleryById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentGallery = action.payload;
            })
            .addCase(fetchGalleryById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(createGallery.fulfilled, (state, action) => {
                state.galleries.unshift(action.payload);
                state.total += 1;
            })
            .addCase(deleteGallery.fulfilled, (state, action) => {
                state.galleries = state.galleries.filter(g => g._id !== action.payload);
                state.total -= 1;
            });
    },
});

export const { clearCurrentGallery } = gallerySlice.actions;
export default gallerySlice.reducer;