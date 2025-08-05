import Layout from '@/components/Layout'
import utilStyle from "@/styles/utils.module.css";
import styles from "@/styles/home.module.css";
import Link from 'next/link';
import { getPostsData } from '../../lib/posts';

  //SSG
export async function getStaticProps() {
  const allPostsData = getPostsData();

  return {
    props: {
      allPostsData,
    },
  };
};





export default function Home({ allPostsData }) {
  return (
    <Layout>
      <section>
        <p className={utilStyle.headingMd}>
          B'z（ビーズ）は、ギタリストの松本孝弘とボーカリストの稲葉浩志からなる日本のロックユニットである.
        </p>
      </section>

      <section className={`${utilStyle.headingMd}${utilStyle.padding1px}`}>
        <h2 className="text-4xl font-bold">アルバム一覧</h2>
        <div className={styles.grid}>
          {allPostsData.map(({ id, title, date, thumbnail }) => (
            <article key={id}>
              <Link href={`/posts/${id}`}>
                <img className={styles.thumbnailImage} src={`${thumbnail}`} />
              </Link>
              <Link legacyBehavior href="/">
                <a href="" className={utilStyle.boldText}>
                  {title}
                </a>
              </Link>
              <br />
              <small className={utilStyle.lightText}>{date}</small>
            </article>
          ))}
          ;
        </div>
      </section>
    </Layout>
  );
}
