import React from 'react'
import { assets } from '../assets/assets'

const AboutUs = () => {
    return (

        <section id="About" className='px-4 sm:px-6 md:px-10 lg:px-20 py-10 sm:py-14 md:py-16 lg:py-20 overflow-hidden'>

            <div className='max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 sm:gap-12 lg:gap-20'>

                {/* Left Side*/}
                <div className='w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6'>

                    <div className="relative inline-block">
                        <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-black'>
                            About Us
                        </h2>

                        <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>
                    </div>

                    <p className='text-sm sm:text-base lg:text-lg leading-7 text-black/80 max-w-xl'>

                        To be the first venue in the world to have
                        60 multi surface courts at one location and establish
                        the first one stop tennis academy in the Asia Pacific
                        producing grand slam champions.

                    </p>

                    <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 md:gap-10 pt-4 w-full'>

                        <div className='flex flex-col items-center lg:items-start'>
                            <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-primary'>
                                20
                            </h3>

                            <p className='text-sm sm:text-base text-black/70'>
                                Courts
                            </p>
                        </div>

                        <div className='flex flex-col items-center lg:items-start'>
                            <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-primary'>
                                12
                            </h3>

                            <p className='text-sm sm:text-base text-black/70'>
                                Coaches
                            </p>
                        </div>

                        <div className='flex flex-col items-center lg:items-start'>
                            <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-primary'>
                                17
                            </h3>

                            <p className='text-sm sm:text-base text-black/70'>
                                Years
                            </p>
                        </div>

                        <div className='flex flex-col items-center lg:items-start'>
                            <h3 className='text-2xl sm:text-3xl md:text-4xl font-bold text-primary'>
                                10
                            </h3>

                            <p className='text-sm sm:text-base text-black/70'>
                                Clubs
                            </p>
                        </div>

                    </div>

                    {/* Button */}
                    <a
                        href="#"
                        className='mt-4 inline-flex items-center justify-center px-6 sm:px-8 py-3 bg-primary text-white text-sm sm:text-base rounded-full hover:scale-105 transition-all duration-300'
                    >
                        Read More
                    </a>

                </div>

                {/*  Right Side  */}
                <div className='w-full lg:w-1/2'>

                    <img
                        className='w-full h-auto object-cover'
                        src={assets.about}
                        alt="About"
                    />

                </div>

            </div>

        </section>
    )
}

export default AboutUs