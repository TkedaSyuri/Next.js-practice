import { Article } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type ArticleListProps = {
    articles: Article[];
}


const ArticleList = ({articles}: ArticleListProps) => {
  return (
    <div>
      {articles.map(({ id, title, content, createdAt }) => (
        <article className="flex flex-col shadow my-4" key={id}>
          <Link href={`/articles/${id}`} className="hover:opacity-75 flex">
            <Image
              src="/imgs/rocket-launch-g27f6cc26a_1920.jpg"
              width={300}
              height={300}
              alt=""
            />
          </Link>
          <div className="bg-white flex flex-col justify-start p-6">
            <Link
              href="#"
              className="text-blue-700 text-sm font-bold uppercase pb-4"
            >
              {title}
            </Link>
            <Link
              href={`/articles/${id}`}
              className="text-3xl font-bold hover:text-gray-700 pb-4"
            >
              {content}
            </Link>
            <p className="text-sm pb-3">
              By{" "}
              <Link href="#" className="font-semibold hover:text-gray-800">
                David Grzyb
              </Link>
              ,{createdAt}
            </p>
            <Link href={`/articles/${id}`} className="pb-6">
              {content}
            </Link>
            <Link
              href={`/articles/${id}`}
              className="uppercase text-gray-800 hover:text-black"
            >
              続きを読む<i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </article>
      ))}
      ;
    </div>
  );
};

export default ArticleList;
