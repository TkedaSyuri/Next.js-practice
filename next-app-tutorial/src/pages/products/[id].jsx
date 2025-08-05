import { useRouter } from "next/router";
import Link from 'next/link';
//ssg
export async function getStaticProps({ params }) {
  const req = await fetch(`http://localhost:3000/${params.id}.json`);
  const data = await req.json();
  return {
    props: {
      product: data,
    },
  };
}

export async function getStaticPaths() {
    const req = await fetch(`http://localhost:3000/products.json`);
    const data = await req.json();
    
    const paths = data.map((product) => {
        return {
            params: {
                id: product,
            },
        };
    });
            return {
              paths,
              fallback: false,
            };

};

const Product = ({ product }) => {
  const router = useRouter();
  const { id } = router.query;
  return (
    <div>
          <main>
              <h1>{id}のページです</h1>
              <img src={product.image} width="300" height="300" />
              <p>{product.name}</p>
              <br />
              <Link href="/products">
                 <p>商品一覧へ</p>
              </Link>
¥      </main>
    </div>
  );
};

export default Product;
