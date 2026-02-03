import React from 'react'
import Popular from '../component/Popular/Popular'
import Hero from '../component/Hero/Hero'
import Offers from '../component/Offers/Offers'
import NewCollections from '../component/NewCollections/NewCollections'
import NewsLetter from '../component/NewsLetter/NewsLetter'

const Shop = () => {
  return (
    <>
    <div>
        <Hero/>
        <Popular/>
        <Offers/>
        <NewCollections/>
        <NewsLetter/>
    </div>
    </>
  )
}

export default Shop