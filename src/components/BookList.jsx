import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getAllBooks } from '../redux/bookSlice'
import Book from './Book.jsx'
import '../css/List.css'
function BookList() {
    const dispatch = useDispatch()
    const { books } = useSelector((store) => store.book)
    console.log(books)
    useEffect(() => {
        dispatch(getAllBooks())
    }, [])

    return (
        <div className='flex-row' style={{
            flexWrap: 'wrap'
        }}>
            {
                books && books.map((book) => (
                    <Book key={book.url} props={book} />


                ))
            }
        </div>
    )
}

export default BookList