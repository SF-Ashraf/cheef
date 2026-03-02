import { useParams } from "react-router-dom"
import { mealsData } from "../Data/mealsData"
import { useState } from "react"

function DetailsMeal() {
  const count = 0
  const {id} = useParams()
  const useDetailsMeal = mealsData.find((meal) => meal.idMeal == id)
  const [selectPic , setSelectPic] = useState(
    useDetailsMeal.mealPictures[count].mealPicture
  )
  

  return (
    <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 my-20">
              <div>
                  <img className="w-full h-96 object-cover rounded-2xl " src={selectPic} alt="meal" />

                  <div className="flex flex-wrap items-center my-5 gap-4 justify-center">
                  {useDetailsMeal.mealPictures.map((pic , index) =>{
                    return(
                      <div key={index} >
                          <img className="w-24 h-24 object-cover hover:scale-105 duration-100 ease-in-out cursor-pointer " src={pic.mealPicture} alt="meal" onClick={()=> setSelectPic(pic.mealPicture)}/>
                      </div>
                    )
                  })} 



                  
              </div>
              </div>
              
              <div>
                  {useDetailsMeal.ingredients.map((ingredient , index) =>{
                    return(
                      <div key={index} className="ms-4">
                      <p className="bg-gray-400/20 text-gray-900 rounded-2xl mb-1 px-3 h-7 font-medium">{ingredient.ingredient}</p>
                    </div>
                    )
                  })}

                  <button className="bg-amber-400 text-black text-center py-2 w-full rounded-xl mt-5 font-medium cursor-pointer hover:bg-amber-400/80 transation duration-100 ease-in-out ">Add To Cart</button>
              </div>
              

              
          </div>


    </div>
  )
}

export default DetailsMeal
