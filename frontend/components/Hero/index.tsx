import React from 'react'
import styles from './hero.module.css'

const Hero = () => {
  return (
    <div className="flex justify-center items-center">
    <div className={`${styles.hero} w-[99vw] md:h-[50vh] lg:h-[75vh] mt-[40px] mb-[20px]`}>
        <div className="flex flex-col  justify-center items-center font-SairaSencil container  w-full ">
            <p className=" 1xl:text-[82px] max-w-7xl xl:text-[70px] lg:text-[50px] text-start text-[60px] text-[#023047] font-saira">
                Welcome to Elite Zones
            </p>
            <div className="md:text-[30px] text-[35px] text-[#023047] font-mono  max-w-xl ml-[650px]">
                The key to Real Asset
            </div>
        </div>
    </div>
    </div>
  )
}

export default Hero