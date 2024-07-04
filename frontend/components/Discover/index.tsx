import React from 'react'
import styles from './Discover.module.css'
import Image from 'next/image'
import res_img from '@/public/HomePage/residential_img.png'
import com_img from '@/public/HomePage/commercial_img.png'
import ind_img from '@/public/HomePage/industrial_img.png'

const Discover = () => {
  return (
    <>
      <div className={styles.Discover_container}>
        <h1 className={styles.my_heading}>Discover Properties</h1>
        <div className={styles.cards_container}>
          <div className={styles.card}>
            {/* <Image src={res_img} alt='' className={styles.img}/> */}
            <div className={styles.img1}></div>
            <h2 className={`${styles.my_h2} font-mono`}>Residential <br/>Real Estate</h2>
          </div>
          <div className={styles.card}>
            {/* <Image src={com_img} alt='' className={styles.img}/> */}
            <div className={styles.img2}></div>
            <h2 className={`${styles.my_h2} font-mono`}>Commercial <br/>Real Estate</h2>
          </div>
          <div className={styles.card}>
            {/* <Image src={ind_img} alt='' className={styles.img}/> */}
            <div className={styles.img3}></div>
            <h2 className={`${styles.my_h2} font-mono`}>Industrial <br/>Real Estate</h2>
          </div>

        </div>
      </div>
    </>
  )
}

export default Discover