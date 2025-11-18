import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';

const Navbar = () => {

    const navigate = useNavigate();
    
  return (
    <div className='bg-blue-500 h-28 flex items-center justify-between'>
      <div className='mx-8 text-white'>
        <p className='font-semibold text-4xl'>Navbar</p>
      </div>
      <div className='flex gap-5 mx-8 text-white text-xl'>
        <Link to='/'>Home</Link>
        <Link to='/product'>Product</Link>
        <Link to='/about'>About</Link>
      </div>
    </div>
  )
}

export default Navbar
