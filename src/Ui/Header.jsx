import React from 'react'
import Logo from '../Components/Logo'
import BtnAddMeal from '../Components/BtnAddMeal'
import IconsShoping from '../Components/IconsShoping'

function Header() {
  return (
    <div className='header bg-gray-800 py-1'>
        <div className="container mx-auto">
            <div className="flex items-center justify-between">
                <div className='flex items-center gap-4'>
                    <Logo />
                    <BtnAddMeal />
                </div>
                 <div>
                        <IconsShoping />
                 </div>
            </div>
        </div>
    </div>
  )
}

export default Header 
