import React from 'react'

function WatchList() {
  return (
    <><div className='flex justify-center my-4'>
          <input type='text' placeholder='Search movies' className='bg-gray-200 h-[3rem] w-[18rem] outline-none px-4'></input>
      </div>
      <div className='overflow-hidden rounded-lg border border-gray-200 m-8'>
              <table className='w-full text-gray-500 text-center'>
                  <thead className='border-b-2'>
                      <tr>
                          <th>Name</th>
                          <th>Rating</th>
                          <th>Poppularity</th>
                          <th>Genere</th>

                      </tr>
                  </thead>
                  <tbody>
                    <tr className='border-b-2'>
                        <td className='flex items-center px-6 py-4'>
                            <img className='h=[5rem] w-[5rem] object-cover'src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGW2R_p-Nb0CjR0iB4B2sjvrCV62A4DykGaQ&s`}/>
                        </td>
                    </tr>
                  </tbody>
              </table>
          </div></>

  )
}

export default WatchList