// import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddItemPage from './pages/AddItemPage';
import EditItemPage from './pages/EditItemPage';
import DeleteItemPage from './pages/DeleteItemPage';
import Navbar from './components/Navbar';


function App() {
  


  return (
    <>
      
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-item" element={<AddItemPage />} />
        <Route path="/edit-item/:id" element={<EditItemPage />} />
        <Route path="/delete-item/:id" element={<DeleteItemPage />} />
      </Routes>
      
      </>
  )
}

export default App
