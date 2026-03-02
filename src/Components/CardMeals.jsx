import {  InfoIcon, PinIcon, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'


function CardMeals({meal}) {
  return (
    <div>
        <div className="card ">
            <div className="card-body w-100  relative" >
                <img className='object-cover w-70 h-60 rounded-t-xl ' src={meal.strMealThumb} alt="meal" />


                <div className="icon-inter-active opacity-0 hover:opacity-100 w-70 h-60 bg-gray-800/30 absolute top-0 flex items-center justify-center gap-10 duration-300 ease-in-out">
                    <Link to={`/details-meal/${meal.idMeal}`}><InfoIcon className='flex items-center justify-center bg-white/50 w-9 h-9 rounded-xl cursor-pointer'/></Link>
                    <Link to={`/edit-meal/${meal.idMeal}`}><PinIcon   className='flex items-center justify-center bg-white/50 w-9 h-9 rounded-xl cursor-pointer'/></Link>
                    <Trash2   className='flex items-center justify-center bg-white/50 w-9 h-9 rounded-xl cursor-pointer'/>
                </div>
            </div>

            <div className="card-items px-5 mb-20 w-70 shadow-2xl py-2 rounded-2xl">
                <p className='text-gray-400 font-bold'>Description: {meal.strMeal.slice(0 , 10)}............</p>
                <p className='text-center text-pink-500 font-bold '>Price: $ {meal.price}</p>
            </div>
        </div>
    </div>
  )
}

export default CardMeals
