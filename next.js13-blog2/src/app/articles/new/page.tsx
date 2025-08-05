"use client"

import { createArticle } from "@/blogAPI";
import { useRouter } from 'next/navigation';
import React, { useState } from "react";

const CreateBlogPage = () => {
  const router = useRouter();

  const [id, setId] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");


  const handleSubmit = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await createArticle(id,title,content);
    
    router.push("/");
    router.refresh();
  };

  return (
    <div>
      <h2>ブログ新規作成</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label>URL</label>
          <input
            type="text"
            onChange={(e) => setId(e.target.value)}
            className="shadow border rounded w-full py2 px-3 text-gray-300 focus: outline-none"
          />
        </div>
        <div className="mb-2">
          <label>タイトル</label>
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            className="shadow border rounded w-full py2 px-3 text-gray-300 focus: outline-none"
          />
        </div>
        <div className="mb-2">
          <label>本文</label>
          <input
            type="text"
            onChange={(e) => setContent(e.target.value)}
            className="shadow border rounded w-full py2 px-3 text-gray-300 focus: outline-none"
          />
        </div>
        <button
          type="submit"
          className="py-3 px-4 my-3 border rounded-md bg-orange-400"
        >
          ブログ作成
        </button>
      </form>
    </div>
  );
};

export default CreateBlogPage;
