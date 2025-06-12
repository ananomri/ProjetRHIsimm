import React from 'react'
import { FaUser } from 'react-icons/fa'  // Note the capital F and no 'fa' prefix
import { useAuth } from '../../context/authContext'

const SummaryCard = () => {
    const {user} =useAuth();
  return (
    <div className='p-6'>
    <div className=' rounded flex bg-white'>
      <div className={`text-3xl flex justify-center items-center bg-teal-600 text-white px-4`}>
        <FaUser />  {/* Use as a component */}
      </div>
      <div className='pl-4 py-1'>
        <p className='text-lg font-semibold'>welcome back</p>
        <p className='text-xl font-bold'>{user.name}</p>
      </div>
    </div>
    </div>
  )
}

export default SummaryCard