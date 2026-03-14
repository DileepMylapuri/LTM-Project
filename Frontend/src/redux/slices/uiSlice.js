import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        sidebarOpen: false,
        lightboxOpen: false,
        lightboxIndex: 0,
        createGalleryModalOpen: false,
    },
    reducers: {
        toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
        closeSidebar: (state) => { state.sidebarOpen = false; },
        openLightbox: (state, action) => {
            state.lightboxOpen = true;
            state.lightboxIndex = action.payload || 0;
        },
        closeLightbox: (state) => { state.lightboxOpen = false; },
        toggleCreateGalleryModal: (state) => {
            state.createGalleryModalOpen = !state.createGalleryModalOpen;
        },
    },
});

export const { toggleSidebar, closeSidebar, openLightbox, closeLightbox, toggleCreateGalleryModal } = uiSlice.actions;
export default uiSlice.reducer;