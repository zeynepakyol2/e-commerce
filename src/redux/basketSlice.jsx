
import { createSlice } from '@reduxjs/toolkit'
import { act } from 'react';
//local storage sadece string tutar.biz array ya da object kullanmak istediğimiz için okurken json.parse kaydederken json.stringify kullanırız.


//REDUXTA KURAL:::state sadece reducers içinde değişebilir

const getBasketFromStorage = () => {
    if (localStorage.getItem("basket")) {
        return JSON.parse(localStorage.getItem("basket"))
    }
    return [];
}

const initialState = {
    books: getBasketFromStorage(),
}


const writeFromBasketToStorage = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket))
}



export const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {
        addToBasket: (state, action) => {
            const findBook = state.books && state.books.find((book) => book.isbn13 === action.payload.isbn13)
            if (findBook) {
                const extractedBooks = state.books.filter((book) => book.isbn13 != action.payload.isbn13)
                findBook.count += action.payload.count

                state.books = [...extractedBooks, findBook]
                writeFromBasketToStorage(state.books)

            } else {
                state.books = [...state.books, action.payload]
                writeFromBasketToStorage(state.books)
            }
        }

    }
}
)

export const { addToBasket } = basketSlice.actions
export default basketSlice.reducer