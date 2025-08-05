import Head from 'next/head'
import React, { Children } from 'react'
import styles from "./layout.module.css";
import utilStyle from "@/styles/utils.module.css";
import Image from 'next/image'





const Layout = ({ children}) => {
  return (
      <div className={ styles.container}>
      <Head>
        <link rel="icon" href="/favicon.icon" />
      </Head>
          <header className={ styles.header}>
              <Image
      src="/imgs/B'z.jpeg"
      className={ utilStyle.borderCircle}
      width={300}
      height={300}
      alt="Picture of the author"
    />
        <h1 className={utilStyle.heading2Xl}>B'z</h1>
          </header>
          <main>{children}</main>
    </div>
  );
}

export default Layout