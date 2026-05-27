import React from 'react'
import { assets } from '../assets/assets'
import { FiPhone } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { TbBrandFacebook } from "react-icons/tb";
import { RiTwitterXLine } from "react-icons/ri";
import { IoLogoInstagram } from "react-icons/io";
import { SlSocialYoutube } from "react-icons/sl";

const Footer = () => {
    return (
        <section id="Footer" className='mt-10'>

            <div className="grid grid-cols-1 lg:grid-cols-3 overflow-hidden gap-10 lg:gap-0">

                {/* Logo */}
                <div className="lg:col-span-1 flex items-center justify-center lg:justify-start px-4 sm:px-6 lg:px-20">

                    <img
                        onClick={() => navigate('/')}
                        className='w-24 sm:w-28 md:w-32 cursor-pointer'
                        src={assets.logo}
                        alt="logo"
                    />

                </div>

                {/* Right Content */}
                <div className="lg:col-span-2 px-4 sm:px-6 md:px-10 lg:px-20">

                    {/* Menu */}
                    <ul className='pb-6 sm:pb-10 border-b border-black hidden md:flex items-center gap-5 lg:gap-10 flex-wrap font-normal text-sm lg:text-base'>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#About">About Us</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#Coaches_Events">Coaches</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#">News</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#"> Matches</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#Coaches_Events">Events</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#">FAQs</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#Programs">Programs</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#">Amenities</a>
                        </li>

                        <li className='cursor-pointer hover:text-primary transition-all duration-300'>
                            <a href="#">Blogs</a>
                        </li>

                    </ul>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 my-8">

                        <div>

                            <h2 className="text-lg font-medium text-primary mb-4">
                                Signature Slam Academy
                            </h2>

                            <p className="text-sm sm:text-base font-normal mb-5 leading-6">
                                30 wills hill road, lovedale, nSW
                            </p>

                            {/* Phone */}
                            <div className="flex items-center gap-2 mb-4">

                                <div className="flex items-center justify-center">
                                    <FiPhone className="text-lg text-primary" />
                                </div>

                                <div>
                                    <a
                                        href="tel:+915642589752"
                                        className="font-normal text-sm sm:text-base text-black"
                                    >
                                        + 91 5642589752
                                    </a>
                                </div>

                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-2">

                                <div className="flex items-center justify-center">
                                    <HiOutlineMail className="text-lg text-primary" />
                                </div>

                                <div>
                                    <a
                                        href="mailto:info@ssagroup.com"
                                        className="font-medium break-all text-sm sm:text-base"
                                    >
                                        info@ssagroup.com
                                    </a>
                                </div>

                            </div>

                        </div>

                        <div>

                            <h2 className="text-lg font-medium text-primary mb-4">
                                Connect with us
                            </h2>

                            <div className="flex flex-wrap justify-start gap-4 text-lg sm:text-xl">

                                <a href="#">
                                    <TbBrandFacebook />
                                </a>

                                <a href="#">
                                    <RiTwitterXLine />
                                </a>

                                <a href="#">
                                    <IoLogoInstagram />
                                </a>

                                <a href="#">
                                    <SlSocialYoutube />
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Bottom Bar */}
            <div className="bg-[linear-gradient(90.14deg,#003A5D_22.84%,#99B81B_89.63%)] px-4 sm:px-6 md:px-10 lg:px-20 py-3">

                <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-center">

                    <h3 className="text-white text-xs sm:text-sm font-normal">
                        Terms And Condition
                    </h3>

                    <h3 className="text-white text-xs sm:text-sm font-normal break-words">
                        © 2023 All Rights Reserved www.signatureslamacademy.com
                    </h3>

                    <h3 className="text-white text-xs sm:text-sm font-normal">
                        Privacy Policy
                    </h3>

                </div>

            </div>

        </section>
    )
}

export default Footer