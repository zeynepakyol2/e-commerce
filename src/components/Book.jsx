import React from 'react'
import '../css/List.css'
import { useNavigate } from 'react-router-dom'
function Book({ props }) {
    console.log(props)
    const { isbn13, image, title, price } = props;

    const navigate = useNavigate()
    return (


        <div className='card' >

            <img className='image' src={image} />
            <div className='flex-column'>
                <h3 style={{ height: '20px' }}>{title}</h3>
                <h2>{price}</h2>
            </div>

            <div>
                <button onClick={() => navigate('book-details/' + isbn13)} className='detail-button'>Detay</button>
            </div>
        </div>
    )
}

export default Book