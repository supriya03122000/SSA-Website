import React from 'react'
import { BsArrowRight } from "react-icons/bs";
import { assets } from '../assets/assets';

const Features = () => {
    return (
        <div id="Features" className='px-4 sm:px-6 md:px-10 lg:px-20 py-10 sm:py-14 md:py-16 lg:py-20'>

            <div className='my-10'>

                <div className='flex flex-col md:flex-row flex-wrap items-center md:items-end justify-between gap-5'>

                    {/* ------Left Side------ */}
                    <div className='md:w-1/2  text-center md:text-left'>
                        <div className="relative inline-block">
                            <h2 className='text-2xl sm:text-3xl self-center md:self-start text-black font-bold'>
                                key Features
                            </h2>
                            <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>
                        </div>
                        <p className='pt-2 font-light text-sm sm:text-base'>
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>

                    </div>

                    <a
                        href="#"
                        className='flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary rounded-[50px] text-white text-sm'
                    >
                        Register Now
                    </a>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 lg:gap-40 mt-10">

                    <div>
                        <ul className="space-y-5 sm:space-y-6">

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>First venue in the world</span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First tennis academy in the world to have capabilities to stage WTA & ATP events too
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First one stop tennis acaderny inAsia Pacific
                                </span>
                            </li>

                        </ul>
                    </div>

                    <div>
                        <ul className="space-y-5 sm:space-y-6">

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>First venue in the world</span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First tennis academy in the world to have capabilities to stage WTA & ATP events too
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius
                                </span>
                            </li>

                            <li className="flex gap-2 items-start font-light text-sm leading-[23px]">
                                <BsArrowRight className="w-5 mt-1 text-primary flex-shrink-0" />
                                <span>
                                    First one stop tennis acaderny inAsia Pacific
                                </span>
                            </li>

                        </ul>
                    </div>

                </div>

            </div>

            <div className='lg:mt-30 lg:mb-20 mt-20 mb-10'>

                <div className='flex flex-col md:flex-row flex-wrap items-center md:items-end justify-between gap-5'>

                    {/* ------Left Side------ */}
                    <div className='md:w-1/2 text-center md:text-left'>

                        <div className="relative inline-block">
                            <h2 className='text-2xl sm:text-3xl self-center md:self-start text-black font-bold'>
                                A Glimpse of Excellence
                            </h2>
                            <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>
                        </div>

                        <p className='pt-2 font-light text-sm sm:text-base'>
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>

                    </div>

                    <a
                        href="#"
                        className='flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary rounded-[50px] text-white text-sm'
                    >
                        Register Now
                    </a>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-10 h-auto md:h-[300px]">

                    {/* Small Column */}
                    <div className="md:col-span-1">
                        <img
                            src={assets.glimpse1}
                            alt=""
                            className="w-full h-[250px] sm:h-[300px] md:h-[80%] object-cover rounded-[10px]"
                        />
                    </div>

                    {/* Large Column */}
                    <div className="md:col-span-2">
                        <img
                            src={assets.glimpse2}
                            alt=""
                            className="w-full h-[250px] sm:h-[300px] md:h-[80%] object-cover rounded-[10px]"
                        />
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Features