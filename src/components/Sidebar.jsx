import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'

const Sidebar = () => {
    const {text} = useContext(StoreContext);
    console.log(text)
  return (
    <div>
      
    </div>
  )
}

export default Sidebar
