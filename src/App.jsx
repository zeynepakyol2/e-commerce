import { useState } from 'react'
import './App.css'
import Container from '@mui/material/Container';
import Header from './components/Header';
import BookList from './components/BookList'
import Book from './components/Book';
import Loading from './components/Loading';
import { Router, Routes } from 'react-router-dom';
import RouterConfig from './Config/RouterConfig';
function App() {


  return (
    <>
      <div >

        <Container  >
          <Header />
          <Loading />
          <RouterConfig />
        </Container>

      </div >

    </>
  )
}

export default App
