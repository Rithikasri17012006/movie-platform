import React, { useState } from 'react'
import MovieCard from './MoviesCard'
import axios from 'axios'
import { useEffect } from 'react'
import Pagination from './pagination'
function Movies() {
  const[movies,setMovies]=useState([]);
  const[pageNo,setpageNo]=useState(1);
  const handleprev=()=>{
    if(pageNo===1){
      setpageNo(pageNo);
    }
    else{
      setpageNo(pageNo-1);
    }
  }
  const handlenext=()=>{
    setpageNo(pageNo+1);
  }
  useEffect (() =>{
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=02a62d4ad2a6af3b8e1ca9621c60545a&language=en-US&page=${pageNo}`).then(function(res)  {setMovies(res.data.results);} )
  },[pageNo]);
  return (
    <div className='p-5'>
    <div className=" font-sans text-2xl text-center font-bold">
      Trending Movies</div>

      <div className='flex flex-row justify-around flex-wrap p-2'>
        {movies.map((movieObj)=>{return <MovieCard poster_path={movieObj.poster_path} name={movieObj.original_title}/>})}
        
      </div>
      <Pagination pageNo={pageNo} handlenext={handlenext} handleprev={handleprev}/>
    </div>

  )
}

export default Movies
