import React, { useState } from 'react'
import { Search, House, Headphones, CircleArrowDown, Minus, X, Menu} from 'lucide-react';

const RightNav = () => {

  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
        {/* Center Section */}
        <div className='hidden lg:flex items-center text-white/50 font-bold gap-6'>
          
          <div className='flex items-center gap-5 text-lg'>
            <button>Premium</button>
            <button>Support</button>
            <button>Download</button>

            <Minus 
            className='rotate-90 text-white' 
            size={50} 
            strokeWidth={1} />
          </div>

            {/* Desktop Section */}
          
          <div className='flex items-center gap-5'>
            <button className='flex items-center gap-2'>
              <CircleArrowDown size={20} />InstallApp</button>
            <button>Sign up</button>
            <button className='bg-white text-black px-8 py-3 rounded-full hover:bg-white/10 text-lg'>Log in</button>
          </div>
        </div>
        
        <div className='relative lg:hidden'>
          {/* Menu Button */}
        <button
        onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={32}/> : <Menu size={28} />}
        </button>
        
        {/* Mobile View */}
        {menuOpen && (
        <div className="absolute right-0 top-14 z-50 flex flex-col gap-5 bg-[#111] p-5 rounded-2xl w-64 shadow-lg">

          <button>Premium</button>
          <button>Support</button>
          <button>Download</button>

          <button className="flex items-center justify-center gap-2">
            <CircleArrowDown size={18} />
            Install App
          </button>
          <button>Sign up</button>
          <button className="bg-white text-black py-3 rounded-full font-semibold hover:bg-white/10">
            Log in
          </button>
        </div>
      )}
      </div>
    </>
  )
}

export default RightNav