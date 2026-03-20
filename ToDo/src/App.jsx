import { useState } from 'react'
import './App.css'
import AddItem from './Components/AddItem'

function App(){
  return(
  <div className='body'>
    <h1 className='Header'>My To Do List</h1>
    <AddItem/>
  </div>
)  
}

export default App
