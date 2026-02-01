import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { setSelectedBook } from '../redux/bookSlice'
import '../App.css'
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket } from '../redux/basketSlice'
function BookDetails() {

    const { isbn13 } = useParams()//bu compannete gelen urlnin dinamik kısmını yani idsini aldı.
    const { books, selectedBook } = useSelector((store) => store.book)
    const { title, image, price, subtitle } = selectedBook;

    const [count, setCount] = useState(0);

    const dispatch = useDispatch()
    useEffect(() => {
        getBook()
    }, [])

    const increament = () => {
        setCount(count + 1)
    }
    const decrease = () => {
        setCount(count - 1)
    }


    const addBasket = () => {
        const payload = {
            isbn13,
            title,
            price,
            subtitle,
            count
        }
        dispatch(addToBasket(payload))
    }



    const getBook = () => {

        books && books.map((book) => {
            if (isbn13 == book.isbn13) {
                dispatch(setSelectedBook(book))
            }
        })

    }




    return (
        <div className='img-title'>
            <div>

                <img className='detail-image' src={image}></img>
            </div>

            <div >
                <h3>{title}</h3>
                <h4>{price}</h4>
                <div style={{ display: 'flex', flex: 'row', alignItems: 'center', fontSize: '30px' }}><CiCirclePlus onClick={increament} style={{ marginRight: '5px' }} />
                    <h4>{count}</h4>
                    <CiCircleMinus onClick={decrease} style={{ marginLeft: '5px' }} /></div>
                <button className='basket-button' onClick={addBasket}>Sepete Ekle</button>

            </div>

        </div>
    )
}

export default BookDetails