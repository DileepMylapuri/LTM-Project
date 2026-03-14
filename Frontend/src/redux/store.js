import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import galleryReducer from './slices/gallerySlice'
import mediaReducer from './slices/mediaSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        gallery: galleryReducer,
        media: mediaReducer,
        ui: uiReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }),
})