import React from 'react'
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import { assets } from '../assets/assets';

const CoachesEvents = () => {
    return (
        <div id="Coaches_Event" className="grid grid-cols-1 lg:grid-cols-2 md:mt-100 md-20">

            {/* Left Side*/}
            <div
                className="px-6 sm:px-10 md:px-14 lg:px-20 py-10 sm:py-12 relative min-h-[250px] sm:min-h-[300px] overflow-hidden bg-cover bg-center flex items-center"
                style={{
                    backgroundImage: `url(${assets.coaches})`,
                }}
            >

                <div className="absolute inset-0 bg-black/45"></div>

                {/* Content */}
                <div className="relative z-10 text-white">
                    <div className="relative inline-block">
                        <h2 className='text-2xl sm:text-3xl font-bold '>
                            Our Coaches
                        </h2>
                        <span className="absolute -top-1 -right-3 w-2 h-2 bg-white rounded-full"></span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base font-light max-w-lg text-white leading-6 sm:leading-7">
                        Lorem Ipsum has been the industry's standard<br />
                        dummy text ever since the 1500s,
                    </p>

                    <a
                        href="#"
                        className="inline-flex items-center mt-6 text-sm sm:text-base font-medium"
                    >
                        Read More

                        <LiaLongArrowAltRightSolid className='ml-1 text-base sm:text-lg font-medium' />
                    </a>

                </div>

            </div>

            {/* Right Side */}
            <div
                className="px-6 sm:px-10 md:px-14 lg:px-20 py-10 sm:py-12 relative min-h-[250px] sm:min-h-[300px] overflow-hidden bg-primary bg-contain bg-no-repeat bg-right flex items-center"
                style={{
                    backgroundImage: `url(${assets.events})`,
                }}
            >

                <div className="absolute inset-0 bg-black/45"></div>

                {/* Content */}
                <div className="relative z-10 text-white">
                    <div className="relative inline-block">
                        <h2 className='text-2xl sm:text-3xl font-bold '>
                            Events
                        </h2>
                        <span className="absolute -top-1 -right-3 w-2 h-2 bg-white rounded-full"></span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base font-light max-w-lg text-white leading-6 sm:leading-7">
                        Lorem Ipsum has been the industry's standard<br />
                        dummy text ever since the 1500s,
                    </p>

                    <a
                        href="#"
                        className="inline-flex items-center mt-6 text-sm sm:text-base font-medium"
                    >
                        Read More

                        <LiaLongArrowAltRightSolid className='ml-1 text-base sm:text-lg font-medium' />
                    </a>

                </div>

            </div>

        </div>
    )
}

export default CoachesEvents