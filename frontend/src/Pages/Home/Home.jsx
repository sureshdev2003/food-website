import React, { useState } from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
import ExpoleMenu from '../../Components/ExpoleMenu/ExpoleMenu'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import AppDownload from '../../Components/AppDownload/AppDownload'



const Home = () => {


  const [category,setCategory] = useState("All");


  return (
    <div>
      <Header/>
      <ExpoleMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <AppDownload/>

    </div>
  )
}

export default Home