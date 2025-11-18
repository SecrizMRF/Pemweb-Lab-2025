import React, { useState } from 'react'

const Home = () => {
    let [value, setValue] = useState('-')
    const handleClick = (answer) => {
        setValue(answer);
    }
  return (
    <>
    <div className='h-[80vh] flex flex-col justify-center items-center'>
        <div>
            <h1 className='font-bold text-5xl'>Welcome to Home</h1> 
        </div>
        <div className='mt-4 flex justify-center flex-col text-2xl font-semibold text-center'>
            <p>I Love <span className='text-green-400'>React</span> ?</p>            
            <p>Answer: {value}</p>
            <div className='mt-5'>
                <button className='bg-green-300 font-semibold text-2xl rounded mx-5 px-5'
                    onClick={() => handleClick('Ya ya ya')}>
                        Yes
                </button>
                <button className='bg-green-300 font-semibold text-2xl rounded mx-5 px-5'
                    onClick={() => handleClick('ckptw')}>
                        No
                </button>
            </div>
        </div>
    </div>
    </>
  )
}

export default Home