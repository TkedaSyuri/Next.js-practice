import Head from "next/head";
import styles from "/components/Layout.module.css";
import utilsStyles from "/styles/utils.module.css";
import Link from "next/link";
import Header from "/components/Herder";

const name = "Takeda";
export const siteTitle = "next.js blog";

function layout({ children, home }) {
  return (
    <div className={styles.container}>
    <Header/>
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <header className={styles.header}>
        {home ? (
          <>
            <img
              src="/images/profile.png"
              className={`${utilsStyles.borderCircle} ${styles.headerHomeImage}`}
            />
            <h1 className={utilsStyles.headingXl}>{name}</h1>
          </>
        ) : (
            <>
                        <img
              src="/images/profile.png"
              className={`${utilsStyles.borderCircle}`}
            />
            <h1 className={utilsStyles.headingXl}>{name}</h1>
            </>
        )}
      </header>
      <main>{children}</main>
      {!home && (
        <div>
          <Link href="/">ホームへ戻る</Link>
        </div>
      )}
    </div>
  );
}

export default layout;
