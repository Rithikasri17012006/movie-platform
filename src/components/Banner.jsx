import React from 'react'

function Banner() {
  return (
    <div
      className="h-[80vh] bg-cover bg-center flex flex-col justify-end"
      style={{ backgroundImage: "url('https://pbs.twimg.com/media/EIs-iykU8AASn2x.jpg:large')" }}
    >
      <div className="h-11 bg-purple-400/50 text-white text-lg font-bold text-center flex items-center justify-center">
        Stranger Things
      </div>
    </div>
  )
}

export default Banner
