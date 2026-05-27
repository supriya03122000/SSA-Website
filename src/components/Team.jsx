import React from 'react'
import { teamData } from '../assets/assets'

const Team = () => {
    return (
        <div id="Teams" className='px-4 sm:px-6 lg:px-20 py-10 sm:py-16 lg:py-10'>

            <div className='mb-10'>

                <div className='flex flex-col md:flex-row flex-wrap items-center justify-between gap-5'>

                    <div className='md:w-1/2'>

                        <div className="relative inline-block">

                            <h2 className='text-3xl self-center md:self-start text-black font-bold'>
                                Meet our professionals
                            </h2>

                            <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>

                        </div>

                        <p className='pt-2 font-light text-sm'>
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                        </p>

                    </div>

                    <a
                        href="#"
                        className='flex items-center gap-2 px-8 py-3 bg-primary rounded-[50px] text-white text-sm'
                    >
                        Register Now
                    </a>

                </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {teamData.map((item, index) => (
                    <div
                        key={index}
                        className="overflow-hidden"
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-[240px] sm:h-[260px] lg:h-[300px] object-cover rounded-[10px]"
                        />

                        <div className="pt-4 text-left">

                            <h3 className="text-2xl font-medium text-black">
                                {item.name}
                            </h3>

                            <p className="text-sm sm:text-base font-light mt-1 italic">
                                {item.role}
                            </p>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default Team