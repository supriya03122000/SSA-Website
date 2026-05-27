import { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    return (
        <nav className='w-full border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-10  relative sticky top-0 z-50 bg-white shadow-md'>

            <div className='flex items-center justify-between max-w-7xl mx-auto '>

                {/* Logo */}
                <img
                    onClick={() => navigate('/')}
                    className='w-28 sm:w-30 cursor-pointer'
                    src={assets.logo}
                    alt="logo"
                />

                {/* Desktop Menu */}
                <ul className='hidden md:flex items-center gap-8 lg:gap-10 font-medium text-sm lg:text-base'>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#About">ABOUT US</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Programs">PROGRAMS</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Features">FEATURES</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Coaches_events">COACHES</a>
                    </li>

                </ul>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className='md:hidden text-3xl leading-none'
                >
                    {open ? '✕' : '☰'}
                </button>

            </div>

            {/* Mobile Menu */}
            <div
                className={`sticky top-0 z-50 bg-white md:hidden absolute left-0 top-full w-full bg-white border-t border-gray-200 transition-all duration-300 overflow-hidden ${open ? 'max-h-72 py-5' : 'max-h-0'
                    }`}
            >

                <ul className='flex flex-col items-center gap-5 text-sm font-medium'>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#About" onClick={() => setOpen(false)}>ABOUT US</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Programs" onClick={() => setOpen(false)}>PROGRAMS</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Features" onClick={() => setOpen(false)}>FEATURES</a>
                    </li>

                    <li className='cursor-pointer hover:text-primary'>
                        <a href="#Coaches_events" onClick={() => setOpen(false)}>COACHES</a>
                    </li>

                </ul>

            </div>

        </nav>
    )
}

export default Navbar