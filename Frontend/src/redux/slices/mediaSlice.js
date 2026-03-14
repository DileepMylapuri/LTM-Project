import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';

export const fetchMediaByGallery = createAsyncThunk(
    'media/fetchByGallery',
    async ({ galleryId, page = 1, limit = 20 }, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.get(`/media/gallery/${galleryId}?page=${page}&limit=${limit}`);
            return { ...data, append: page > 1 };
        } catch (error) {
            return rejectWithValue(error.response?.data?.error || 'Failed to fetch media');
        }
    }
);

export const uploadMedia = createAsyncThunk(
    'media/upload',
    async ({ formData, onProgress }, { rejectWithValue }) => {
        try {
            const { data } = await axiosInstance.post('/media/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress?.(percent);
                },
            });
            toast.success(data.message);
            return data.media;
        } catch (error) {
            const msg = error.response?.data?.error || 'Upload failed. Please try again.';
            toast.error(msg);
            return rejectWithValue(msg);
        }
    }
);

export const deleteMedia = createAsyncThunk('media/delete', async (id, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/media/${id}`);
        toast.success('Photo removed.');
        return id;
    } catch (error) {
        toast.error('Failed to delete photo.');
        return rejectWithValue(error.response?.data?.error);
    }
});

const mediaSlice = createSlice({
    name: 'media',
    initialState: {
        mediaItems: [],
        currentPage: 1,
        totalPages: 1,
        totalMedia: 0,
        hasNextPage: false,
        uploading: false,
        uploadProgress: 0,
        loading: false,
        error: null,
    },
    reducers: {
        clearMedia: (state) => {
            state.mediaItems = [];
            state.currentPage = 1;
            state.totalPages = 1;
            state.totalMedia = 0;
        },
        setUploadProgress: (state, action) => {
            state.uploadProgress = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMediaByGallery.pending, (state) => { state.loading = true; })
            .addCase(fetchMediaByGallery.fulfilled, (state, action) => {
                state.loading = false;
                state.mediaItems = action.payload.append
                    ? [...state.mediaItems, ...action.payload.media]
                    : action.payload.media;
                state.currentPage = action.payload.currentPage;
                state.totalPages = action.payload.totalPages;
                state.totalMedia = action.payload.totalMedia;
                state.hasNextPage = action.payload.hasNextPage;
            })
            .addCase(fetchMediaByGallery.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(uploadMedia.pending, (state) => {
                state.uploading = true;
                state.uploadProgress = 0;
            })
            .addCase(uploadMedia.fulfilled, (state, action) => {
                state.uploading = false;
                state.uploadProgress = 100;
                state.mediaItems = [...action.payload, ...state.mediaItems];
                state.totalMedia += action.payload.length;
            })
            .addCase(uploadMedia.rejected, (state) => {
                state.uploading = false;
                state.uploadProgress = 0;
            })
            .addCase(deleteMedia.fulfilled, (state, action) => {
                state.mediaItems = state.mediaItems.filter(m => m._id !== action.payload);
                state.totalMedia -= 1;
            });
    },
});

export const { clearMedia, setUploadProgress } = mediaSlice.actions;
export default mediaSlice.reducer;