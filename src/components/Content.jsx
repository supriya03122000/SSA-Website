import React from 'react'
import { assets } from '../assets/assets'

const Content = () => {
    return (
        <section className='relative overflow-hidden py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-10'>
            <img
                src={assets.vector}
                alt="vector"
                className='absolute left-[-60px] sm:left-[-40px] top-1/2 -translate-y-1/3 w-32 sm:w-48 md:w-64 lg:w-80'
            />

            <div className='relative z-10 max-w-6xl mx-auto flex flex-col items-center gap-8 sm:gap-10 lg:gap-14'>

                {/* Content */}
                <p className='max-w-2xl text-center text-sm sm:text-base md:text-lg lg:text-xl leading-7 sm:leading-8 text-black font-normal px-2'>

                    To be the first venue in the world to have

                    <span className='font-bold text-primary'>
                        {' '}60 multi surface courts{' '}
                    </span>

                    at one location and establish the first one stop tennis academy
                    in the Asia Pacific producing grand slam champions.

                </p>

                {/* Tabs */}
                <div className='flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 text-sm sm:text-base md:text-lg lg:text-xl font-medium text-[#C1C1C1] text-center'>

                    <span className='text-black border-b-[2.5px] border-primary pb-1 cursor-pointer'>
                        About Us
                    </span>

                    <span className='hover:text-black transition-all duration-300 cursor-pointer'>
                        Coaches
                    </span>

                    <span className='hover:text-black transition-all duration-300 cursor-pointer'>
                        Vision
                    </span>

                    <span className='hover:text-black transition-all duration-300 cursor-pointer'>
                        Mission
                    </span>

                </div>

            </div>

        </section>
    )
}

export default Content