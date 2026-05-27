import React from 'react'
import { assets, programsData } from '../assets/assets'

const Programs = () => {
    return (
        <div id="Programs" className='px-4 sm:px-6 md:px-10 lg:px-20 py-10 sm:py-14 lg:py-20'>

            <div className='flex flex-col md:flex-row flex-wrap items-center md:items-end justify-between gap-5'>

                <div className='md:w-1/2 text-center md:text-left'>
                    <div className="relative inline-block">
                        <h2 className='text-2xl sm:text-3xl self-center md:self-start text-black font-bold'>
                            Programs
                        </h2>
                        <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>
                    </div>

                    <p className='pt-2 font-light text-sm sm:text-base leading-6'>
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>

                </div>

                <a
                    href="#"
                    className='flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary rounded-[50px] text-white text-sm'
                >
                    Register Now
                </a>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">

                {programsData.map((item, index) => (
                    <div
                        key={index}
                        className="relative overflow-hidden rounded-[10px] group"
                    >

                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-[250px] sm:h-[300px] lg:h-[400px] object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute bottom-4 left-0 p-4 text-center w-full">

                            <h3 className="text-white text-lg sm:text-xl font-medium">
                                {item.title}
                            </h3>

                            <p className="text-white text-sm sm:text-base font-light">
                                {item.desc}
                            </p>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default Programs