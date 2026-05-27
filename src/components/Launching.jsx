import React from 'react'
import { assets, connectivityData } from '../assets/assets'

const Launching = () => {
    return (
        <section id="Launching" className='py-10 lg:py-16'>

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] overflow-hidden">

                {/* Left Column */}
                <div className="bg-[linear-gradient(148.19deg,_#003A5D_3.49%,_#99B81B_113.07%)] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">

                    {/* Heading */}
                    <div className='text-white space-y-3'>

                        <h4 className='font-light uppercase tracking-wide text-lg sm:text-xl'>
                            Launching
                        </h4>

                        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight'>
                            Signature Slam Academy
                            Hunter Valley
                        </h2>

                        <p className='text-lg sm:text-xl font-medium pt-2'>
                            SSA Connectivity
                        </p>

                    </div>

                    {/* List */}
                    <ul className="space-y-5 mt-8">

                        {connectivityData.map((item, index) => (
                            <li
                                key={index}
                                className="flex items-center gap-3 text-white text-sm sm:text-base"
                            >

                                <img
                                    src={assets.flag}
                                    className="w-5 h-5 flex-shrink-0"
                                    alt=""
                                />

                                <div className="flex items-center flex-1 gap-3 min-w-0">

                                    <span className="truncate">
                                        {item.name}
                                    </span>

                                    <span className="flex-1 border-b border-dashed border-white/50"></span>

                                    <span className="whitespace-nowrap">
                                        {item.distance}
                                    </span>

                                </div>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* Right Column */}
                <div>

                    <img
                        src={assets.launching}
                        alt="Launching"
                        className="w-full h-full object-cover min-h-[350px] lg:min-h-full"
                    />

                </div>

            </div>

        </section>
    )
}

export default Launching