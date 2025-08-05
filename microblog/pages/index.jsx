import Layout from "/components/Layout";
import utilsStyles from "/styles/utils.module.css";
import Link from "next/link";
import styles from "/styles/Home.module.css";
import { getPostsData } from "lib/post";
import Head from "next/head";
import { siteTitle } from "components/Layout";

export async function getStaticProps() {
  const allPostsData = getPostsData();
  console.log(allPostsData);

  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <div>
      <Layout home>
        <Head>
          <title>{siteTitle}</title>
        </Head>
        <section
          className={`${utilsStyles.headingMd} ${utilsStyles.padding1px}`}
        >
          <p>私はシュリです</p>
        </section>

        <section>
          <h2>エンジニアのブログ</h2>
          <div className={styles.grid}>
            {allPostsData.map(({ id, title, date, thumbnail }) => (
              <article key={id}>
                <Link href={`/posts/${id}`}>
                  <img
           f         src={`${thumbnail}`}
                    className={styles.thumbnailImage}
                  />
                </Link>
                <Link href={`/posts/${id}`} className={utilsStyles.boldText}>
                  <p className={utilsStyles.link_p}>{title}</p>
                </Link>
                <small className={utilsStyles.lightText}>{date}</small>
              </article>
            ))}
          </div>
        </section>
      </Layout>
    </div>
  );
}
