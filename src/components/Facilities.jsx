import React, { useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { FaPlay } from "react-icons/fa";
import { videos } from '../assets/assets';

const VideoSection = () => {

    const videoRefs = useRef([])
    const [playingVideos, setPlayingVideos] = useState({})

    const handlePlay = (index) => {

        const video = videoRefs.current[index]

        if (video.paused) {

            video.play()

            setPlayingVideos((prev) => ({
                ...prev,
                [index]: true
            }))

        } else {

            video.pause()

            setPlayingVideos((prev) => ({
                ...prev,
                [index]: false
            }))
        }
    }

    return (
        <section id="Facilities" className='relative'>

            <div className='px-4 sm:px-6 md:px-10 lg:px-20 py-10 sm:py-14 md:py-16 lg:py-20'>

                <div className='mb-10 lg:mb-40'>
                    <div className="relative inline-block">
                        <h2 className='text-2xl sm:text-3xl text-black font-bold '>
                            Facilities
                        </h2>
                        <span className="absolute -top-1 -right-3 w-2 h-2 bg-primary rounded-full"></span>
                    </div>

                    <p className='pt-2 font-light text-sm sm:text-base leading-6'>
                        Lorem Ipsum has been the industry's standard
                        <br />
                        dummy text ever since the 1500s,
                    </p>

                </div>

            </div>

            {/* Background Section */}
            <div
                className='relative overflow-visible px-4 sm:px-6 md:px-10 lg:px-20 py-16 sm:py-24 lg:py-32'
                style={{
                    background: 'linear-gradient(103.14deg, #002F50 11.16%, #99B81B 111.06%)'
                }}
            >

                {/* Trophy */}
                <img
                    src={assets.trophy}
                    alt=""
                    className='absolute right-0 top-1/2 -translate-y-1/2 w-24 sm:w-40 md:w-56 lg:w-80'
                />

                <div className='relative z-10 flex flex-col gap-16 sm:gap-20 lg:gap-24'>

                    {/* Row 1 */}
                    <div className='flex flex-col lg:flex-row gap-10 lg:gap-16 lg:-mt-80'>

                        {videos.slice(0, 2).map((item, index) => (
                            <div
                                key={index}
                                className='flex flex-col gap-5 w-full lg:w-[400px]'
                            >

                                {/* Video */}
                                <div className='relative overflow-hidden rounded-[10px]'>

                                    <video
                                        ref={(el) => (videoRefs.current[index] = el)}
                                        src={item.video}

                                        className='w-full h-[220px] sm:h-[320px] lg:h-[380px] object-cover rounded-[10px]'
                                    />

                                    <button
                                        onClick={() => handlePlay(index)}
                                        className='absolute inset-0 flex items-center justify-center'
                                    >
                                        <div className='w-7 h-7 rounded-full bg-white flex items-center justify-center'>
                                            {playingVideos[index] ? (
                                                <div className='flex gap-[2px]'>
                                                    <span className='w-[2px] h-3 bg-gray-500'></span>
                                                    <span className='w-[2px] h-3 bg-gray-500'></span>
                                                </div>
                                            ) : (
                                                <FaPlay className='text-gray-500 w-2 ml-1' />
                                            )}
                                        </div>
                                    </button>

                                </div>

                                {/* Content */}
                                <div>

                                    <h2 className='text-white text-[24px] sm:text-[28px] font-medium'>
                                        {item.title}
                                    </h2>

                                    {/* Badges */}
                                    <div className='flex flex-wrap gap-3 mt-4'>

                                        {item.badges.map((badge, i) => (
                                            <span
                                                key={i}
                                                className='px-4 py-1 rounded-[50px] font-light bg-white text-black text-xs sm:text-sm'
                                            >
                                                {badge}
                                            </span>
                                        ))}

                                    </div>

                                    <p className='text-white font-light text-sm sm:text-base mt-5 max-w-xl leading-7'>
                                        {item.desc}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Row 2 */}
                    <div className='flex flex-col lg:flex-row gap-10 lg:gap-16 justify-end lg:pl-20 lg:mb-[-450px]'>

                        {videos.slice(2, 4).map((item, index) => (
                            <div
                                key={index + 2}
                                className='flex flex-col gap-5 w-full lg:w-[400px]'
                            >

                                {/* Video */}
                                <div className='relative rounded-[10px] overflow-hidden'>

                                    <video
                                        ref={(el) => (videoRefs.current[index + 2] = el)}
                                        src={item.video}

                                        className='w-full h-[220px] sm:h-[320px] lg:h-[380px] object-cover rounded-[10px]'
                                    />

                                    <button
                                        onClick={() => handlePlay(index + 2)}
                                        className='absolute inset-0 flex items-center justify-center'
                                    >
                                        <div className='w-7 h-7 rounded-full bg-white flex items-center justify-center'>
                                            {playingVideos[index + 2] ? (
                                                <div className='flex gap-[2px]'>
                                                    <span className='w-[2px] h-3 bg-gray-500'></span>
                                                    <span className='w-[2px] h-3 bg-gray-500'></span>
                                                </div>
                                            ) : (
                                                <FaPlay className='text-gray-500 w-2 ml-1' />
                                            )}
                                        </div>
                                    </button>

                                </div>

                                {/* Content */}
                                <div>

                                    <h2 className='text-white lg:text-black text-[24px] sm:text-[28px] font-medium'>
                                        {item.title}
                                    </h2>

                                    {/* Badges */}
                                    <div className='flex flex-wrap gap-3 mt-4'>

                                        {item.badges.map((badge, i) => (
                                            <span
                                                key={i}
                                                className='px-4 py-1 rounded-[50px] font-light bg-primary text-white  text-xs sm:text-sm'
                                            >
                                                {badge}
                                            </span>
                                        ))}

                                    </div>

                                    <p className='text-white lg:text-black font-light text-sm sm:text-base mt-5 max-w-xl leading-7'>
                                        {item.desc}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </section>
    )
}

export default VideoSection