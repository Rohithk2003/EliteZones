import React from 'react'
import styles from './Stats.module.css'

const Stats = () => {
  return (
    <div className={styles.stat_container}>
        <div className={styles.stat_item}>
            <h1 className='font-inria_serif'>3000+</h1>
            <p className='font-inter'>Number of<br/> properties for sale</p>
        </div>
        <div className={styles.stat_item}>
            <h1 className='font-inria_serif'>100+</h1>
            <p className='font-inter'>Successful<br/> Purchases</p>
        </div>
        <div className={styles.stat_item}>
            <h1 className='font-inria_serif'>14+</h1>
            <p className='font-inter'>Over Cities</p>
        </div>
    </div>
  )
}

export default Stats