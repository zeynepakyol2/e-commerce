import React from 'react'
import { createSlice, createAsyncThunk, isPending } from '@reduxjs/toolkit'
import axios from 'axios'

export const initialState = {
    books: [],
    selectedBook: [],
    loading: false
}
const BASE_URL = "https://api.itbook.store/1.0/new"


export const getAllBooks = createAsyncThunk("getAllBooks", async () => {

    const respones = await axios.get(`${BASE_URL}`)
    return respones.data
}

)

const bookSlice = createSlice({
    name: 'book',
    initialState,
    reducers: {
        setSelectedBook: (state, action) => {
            state.selectedBook = action.payload
        }
    },
    extraReducers: (builder) => {


        builder.addCase(getAllBooks.pending, (state) => {
            state.loading = true;
        }
        )
        builder.addCase(getAllBooks.fulfilled, (state, action) => {
            state.loading = false;
            state.books = action.payload.books;
        })
    }



})
export const { setSelectedBook } = bookSlice.actions
export default bookSlice.reducer