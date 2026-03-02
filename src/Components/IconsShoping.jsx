import { Handbag, WalletMinimal } from 'lucide-react'
import { Link } from 'react-router-dom'

function IconsShoping() {
  return (
    <div className='flex items-center relative gap-10'>
        <Link to={"/shoping/"}><Handbag color='#FBC929' size={35} /></Link> 
        <Link to={"/wallet/"}><WalletMinimal color='#FBC929' size={35}/></Link>
        
        <div className="amount-icons absolute  left-0 bottom-0">
            <p className='text-gray-500 font-medium  translate-x-5 translate-y-2 bg-amber-300 w-7 h-7 flex items-center justify-center rounded-3xl'>0</p>
            <p className='text-gray-500 font-medium translate-x-25 -translate-y-5  bg-amber-300 w-7 h-7 flex items-center justify-center rounded-3xl'> $ 0</p>
        </div>
    </div>
  )
}

export default IconsShoping
