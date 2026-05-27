import React from 'react'
import { assets } from '../assets/assets'
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";
import { HiOutlineArrowLongDown } from "react-icons/hi2";

const Header = () => {
    return (
        <div
            className='relative flex flex-col min-h-screen bg-cover bg-center items-center px-4 overflow-hidden'
            style={{
                backgroundImage: `url(${assets.hero})`
            }}
        >

            {/* ------CONTENT------ */}
            <div className='flex flex-col items-center justify-center gap-1 py-2 sm:py-24 md:py-30 m-auto'>

                <h3 className='text-white text-xs sm:text-sm md:text-lg font-bold tracking-[0.2em] text-center'>
                    SSA HUNTER VALLEY
                </h3>

                <p className='uppercase text-3xl sm:text-4xl md:text-5xl text-center text-white font-light leading-tight'>
                    Grow Your Game with the <br />
                    <span className='font-bold'>Professionals</span>
                </p>

                <div className="w-[180px] sm:w-[250px] md:w-[350px] border border-white"></div>

                <div className="bg-[linear-gradient(90deg,rgba(205,237,78,0)_3.45%,#D2F24F_50.62%,rgba(210,242,79,0)_91.38%)] my-5 py-2 px-5 sm:px-8 md:px-14 text-xs sm:text-sm">

                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 tracking-[0.2em] sm:tracking-[0.285em] uppercase text-white font-normal">

                        <span>adopt</span>

                        <span className="w-2 h-2 bg-white rounded-full"></span>

                        <span>nurture</span>

                        <span className="w-2 h-2 bg-white rounded-full"></span>

                        <span>deliver</span>

                    </div>

                </div>

                {/* ------Button------ */}
                <a
                    href="#"
                    className='flex items-center gap-2 px-6 sm:px-8 py-3 border border-primary rounded-[50px] text-white text-sm m-auto hover:bg-primary hover:text-black duration-300'
                >
                    Register Now
                </a>

            </div>

            {/* ------Right Side------ */}
            <div className='md:w-1/2 relative'></div>

            {/* ------Bottom Arrow------ */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
                <HiOutlineArrowLongDown className="text-primary text-2xl sm:text-3xl" />
            </div>

            {/* ------Right Bottom Content------ */}
            <div className="absolute sm:mb-0 mb-15 md:right-0 sm:bottom-5 bottom-10 right-4 flex flex-col gap-3 sm:gap-4 w-[180px] sm:w-[240px] max-md:relative max-md:w-full max-md:max-w-[240px] max-md:mt-10 max-md:bottom-0 max-md:right-auto max-md:self-end">


                <div className="flex items-center gap-1 justify-end">
                    <MdOutlineKeyboardDoubleArrowLeft className="text-primary text-lg sm:text-xl shrink-0" />

                    <div className="flex items-center gap-3">
                        <p className="text-white text-xs sm:text-sm uppercase font-bold whitespace-nowrap">
                            Weather
                        </p>

                        <div className="h-[1px] bg-primary w-[30px]"></div>
                    </div>
                </div>


                <div className="bg-[#99B81B]/55 text-white p-3 sm:p-5">

                    <h2 className='text-sm sm:text-base font-bold ml-3 mb-2'>
                        Hunter Valley
                    </h2>

                    <div className="flex items-center gap-2">

                        {/* First Column */}
                        <div>
                            <h2 className="text-4xl sm:text-5xl font-bold">
                                19°
                                <sup className='font-light text-lg sm:text-xl'>
                                    C
                                </sup>
                            </h2>
                        </div>

                        <div className="pl-3 sm:pl-4">

                            <p className="text-sm sm:text-base font-bold">
                                Weather
                            </p>

                            <p className="text-[10px] sm:text-xs mt-1">
                                Saturday, 8 pm
                            </p>

                        </div>

                    </div>

                </div>

                <div className="flex items-center gap-3 justify-end">
                    <MdOutlineKeyboardDoubleArrowLeft className="text-primary text-lg sm:text-xl shrink-0" />

                    <div className="flex items-center gap-3">
                        <p className="text-white text-xs sm:text-sm uppercase font-bold whitespace-nowrap">
                            ONGOING MATCHES
                        </p>

                        <div className="h-[1px] bg-primary w-[30px]"></div>
                    </div>
                </div>


                <div className="flex items-center gap-3 justify-end">
                    <MdOutlineKeyboardDoubleArrowLeft className="text-primary text-lg sm:text-xl shrink-0" />

                    <div className="flex items-center gap-3">
                        <p className="text-white text-xs sm:text-sm uppercase font-bold whitespace-nowrap">
                            SCORE
                        </p>

                        <div className="h-[1px] bg-primary w-[30px]"></div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Header