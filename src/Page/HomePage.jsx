import React from 'react'
import { useFetchedMeals } from '../Hooks/useFetchedMeals'

function HomePage() {
  return (
    <div className='container mx-auto'>
        <p className='text-gray-400/80 text-center py-10 text-2xl font-bold'>Meals</p>

        <div className="grid grid-cols-1 lg:cols-3 gap-6">
          
            <div className="card flex items-center flex-wrap justify-center">
              {useFetchedMeals}
            </div>
        </div>
    </div>
  )
}

export default HomePage
