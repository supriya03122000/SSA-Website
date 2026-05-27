import React from 'react'
import { assets } from '../assets/assets'

const Banner = () => {
    return (
        <div
            className='mt-10 sm:mt-14 lg:mt-20 flex flex-col flex-wrap bg-cover bg-center items-center px-4 sm:px-6'
            style={{
                backgroundImage: `url(${assets.waveBg})`
            }}
        >

            <div className='py-12 sm:py-16 lg:py-20 flex flex-col gap-6 sm:gap-8 lg:gap-10 max-w-full sm:max-w-[85%] lg:max-w-[70%]'>

                <p className='font-semibold text-xl sm:text-2xl lg:text-3xl leading-8 sm:leading-10 text-white text-left'>
                    ‘’ We have created an environment ideal for building craft. Our goal is to be recognized as the best tennis performance centre in the world. ”
                </p>

                <div className='border-b border-white'></div>

                <div>
                    <h3 className='text-white font-medium text-lg sm:text-xl'>
                        John Doe
                    </h3>

                    <h4 className='text-sm sm:text-base font-normal text-white'>
                        chairman
                    </h4>
                </div>

            </div>

        </div>
    )
}

export default Banner