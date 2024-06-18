import React from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  return (
    <nav className={styles['navbar-con']}>
      <Link href="/">
        <h1 className={styles['nav-title']}><span className={styles['captilize']}>E</span>LITE<span className={styles['captilize']}>Z</span>ONES.IN</h1>
      </Link>
      <ul className={styles['list-con'] }>
        <Link href="/residential"><li>RESIDENTIAL</li></Link>
        <Link href="/commercial"><li>COMMERCIAL</li></Link>
        <Link href="/itparks"><li>IT PARKS</li></Link>
        <Link href="/warehouses"><li>WAREHOUSES</li></Link>
      </ul>
    </nav>
  );
};

export default Navbar;
