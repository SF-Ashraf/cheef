import CardMeals from "../Components/CardMeals";
import { mealsData } from "../Data/mealsData";

export const useFetchedMeals = mealsData.map((meal) =>{
    return <CardMeals key={meal.idMeal} meal={meal} />
})

