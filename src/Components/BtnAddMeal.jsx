import React from 'react'
import { Link } from 'react-router-dom'

function BtnAddMeal() {
  return (
     <Link to={"/add-meal/"} className='bg-amber-400  px-3 py-1 rounded-xl font-medium text-white/50 hover:text-white'>Add Meal</Link>
    
  )
}

export default BtnAddMeal
   