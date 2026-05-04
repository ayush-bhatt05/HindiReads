import React from 'react'
import Banner from './Banner'
import TopSellers from './TopSellers'
import Recommened from './Recommened'
import News from './News'

const Home = () => {
  return (
    <div className="space-y-10">
        <Banner/>
        <TopSellers/>
        <Recommened/>
        <News/>
    </div>
  )
}

export default Home
