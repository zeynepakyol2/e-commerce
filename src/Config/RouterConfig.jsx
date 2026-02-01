import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import BookDetails from '../components/BookDetails'

function RouterConfig() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/book-details/:isbn13' element={<BookDetails />} />
        </Routes>
    )
}

export default RouterConfig