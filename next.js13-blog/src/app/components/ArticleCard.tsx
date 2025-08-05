import React from 'react';
import Link from 'next/link';
import Image from "next/image";
import { Article } from "@/types";

type ArticleCardProps = {
  article: Article;
};

const ArticleCard = ({article}:ArticleCardProps ) => {
  return (
        <article className="shadow my-4 flex flex-col " key={article.id}>
          <Link href={`articles/${article.id}`} className="hover:opacity-75">
            <Image
              src={`http://source.unsplash.com/collection/1346951/1000x500?sig=${article.id}`}
              alt=""
              width={1280}
              height={300}
            />
          </Link>
          <div className="bg-white flex flex-col justify-start p-6 ">
            <Link
              href={`article${article.id}`}
              className="text-blue-700 pb-4 font-bold"
            >
              Technology
            </Link>
            <Link
              href={`article${article.id}`}
              className="text-slate-900 text-3xl font-bold hover:text-gray-500 pb-4"
            >
              {article.title}
            </Link>
            <p className="text-sm pb-3 text-slate-900 ">
              publish on {new Date(article.createdAt).toLocaleString()}
            </p>
            <Link href="#" className="text-slate-900 pb-6 ">
              {article.content.length > 70 ?  article.content.substring(0,70)+"..." : article.content }
            </Link>
            <Link
              href={`article${article.id}`}
              className="text-pink-800 hover:text-pink-500"
            >
              続きを読む
            </Link>
          </div>
        </article>
  )
}

export default ArticleCard