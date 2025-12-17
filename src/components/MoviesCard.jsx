import React from 'react'

function MovieCard({poster_path,name}) {
  return (
    <div 
      className="relative h-[40vh] w-[160px] rounded-xl bg-center bg-cover transition-transform hover:scale-110 duration-300 hover: cursor-pointer flex flex-col justify-between mb-8"
      style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})` }}
    >
<div className=" absolute  bg-purple-400/50 text-white text-lg font-medium text-center flex items-center justify-center bottom-0 w-full rounded-b-xl">
        {name}
      </div>
    </div>
  )
}

export default MovieCard
