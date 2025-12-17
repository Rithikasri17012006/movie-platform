import React from 'react'

function Pagination({handlenext,handleprev,pageNo}) {
  return (
    <div className=' bg-purple-400/50 p-4 mt-8  justify-center flex'>
      <div className='px-8 hover:cursor-pointer ' onClick={handleprev}><i class="fa-solid fa-arrow-left"></i></div>
      <div className='px-8'>{pageNo}</div>
      <div className='px-8 hover:cursor-pointer' onClick={handlenext}><i class="fa-solid fa-arrow-right"></i></div>
    </div>
  )
}

export default Pagination