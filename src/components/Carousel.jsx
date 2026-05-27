import React from 'react'

const Carousel = () => {
    return (
        <div className="flex flex-row items-center self-center justify-center gap-20 sm:gap-5  font-bold text-5xl uppercase overflow-hidden py-10">
            <div className='flex flex-row items-center gap-10'>
                <p className="text-primary">
                    adopt
                </p>

                <span className="w-2 h-2 rounded-full bg-primary"></span>
            </div>
            <div className='flex flex-row items-center gap-10'>
                <p className="text-transparent [--tw-text-stroke-color:theme(colors.primary)] [-webkit-text-stroke:1px_var(--tw-text-stroke-color)] font-bold">
                    nurture
                </p>

                <span className="w-2 h-2 rounded-full bg-primary"></span>
            </div>
            <div className='flex flex-row items-center gap-10'>
                <p className="text-primary">
                    deliver
                </p>

                <span className="w-2 h-2 rounded-full bg-primary"></span>
            </div>
            <div className='flex flex-row items-center gap-10'>
                <p className="text-transparent [--tw-text-stroke-color:theme(colors.primary)] [-webkit-text-stroke:1px_var(--tw-text-stroke-color)] font-bold">
                    adopt
                </p>

                <span className="w-2 h-2 rounded-full bg-primary"></span>
            </div>
            <div className='flex flex-row items-center gap-10'>
                <p className="text-primary">
                    nurture
                </p>

                <span className="w-2 h-2 rounded-full bg-primary"></span>
            </div>
            <div className='flex flex-row items-center gap-10'>
                <p className="text-transparent [--tw-text-stroke-color:theme(colors.primary)] [-webkit-text-stroke:1px_var(--tw-text-stroke-color)] font-bold">
                    deliver
                </p>
            </div>
        </div >
    )
}

export default Carousel