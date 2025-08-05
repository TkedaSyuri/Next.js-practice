import Link from 'next/link';


export default function ProductsList() {
    return (
      <div>
        <main>
          <h2 className="">商品一覧</h2>
          <ul>
            <li>
              <Link legacyBehavior href="/products/smartphone">
                <a href="">スマートフォン</a>
              </Link>
            </li>
            <li>
              <Link legacyBehavior href="/products/headphone">
                <a href="">ヘッドフォン</a>
              </Link>
            </li>
            <li>
              <Link legacyBehavior href="/products/pc">
                <a href="">パソコン</a>
              </Link>
            </li>
          </ul>
        </main>
      </div>
    );
}