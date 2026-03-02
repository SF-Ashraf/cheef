import { Link } from "react-router-dom"
import LogoIamge from "../assets/Images/mealschefLogo.png"
function Logo() {
  return (
    <div className="text-center">
      <img className="w-16 h-16" src={LogoIamge} alt="LogoIamge" />
      <Link className="text-amber-300 font-semibold" to={"/"}>Cheefs</Link>
    </div>
  )
}

export default Logo
