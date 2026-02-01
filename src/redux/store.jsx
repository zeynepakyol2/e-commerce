import { configureStore } from '@reduxjs/toolkit'
import bookReducer from './bookSlice'
import basketReducer from './basketSlice'
export const store = configureStore({
    reducer: {
        book: bookReducer,
        basket: basketReducer
    },
})