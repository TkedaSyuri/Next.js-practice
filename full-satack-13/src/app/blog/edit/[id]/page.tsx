"use client";

import React, { useRef,useEffect } from "react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast";

const editBlog = async (
  title: string | undefined,
  description: string | undefined,
  id: number
) => {
  const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, description, id }),
  });
  return res.json();
};

const getBlogById = async (id: number) => {
  const res = await fetch(`http://localhost:3000/api/blog/${id}`);
  const data = await res.json();

    return data.post;
};
const deleteBlog = async (id: number) => {
    const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
  const data = await res.json();

    return data.post;
};

const EditPost = ({ params }: { params: { id: number } }) => {
    useEffect(() => {
        getBlogById(params.id).then((data) => {
            titleRef.current!.value = data.title;
            descriptionRef.current!.value = data.description
        }).catch(err => {
            toast.error("エラーが発生", { id: "1" });
        });
},[])

  const router = useRouter();
  const titleRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    toast.loading("編集中・・・", { id: "1" });
    await editBlog(
      titleRef.current?.value,
      descriptionRef.current?.value,
      params.id
    );
    toast.success("編集しました！", { id: "1" });

    router.push("/");
    router.refresh();
  };
    
    const handleDelete = async () => {
        toast.loading("削除中です・・・", { id: "1" })
        await deleteBlog(params.id);
        toast.success("削除完了しました！", { id: "1" });

    }

  return (
    <>
      <Toaster />
      <div className="w-full m-auto flex my-4">
        <div className="flex flex-col justify-center items-center m-auto">
          <p className="text-2xl text-slate-200 font-bold p-3">
            ブログの編集 🚀
          </p>
          <form onSubmit={handleSubmit}>
                      <input
                          ref={titleRef}
              placeholder="タイトルを入力"
              type="text"
              className="rounded-md px-4 w-full py-2 my-2"
            />
            <textarea
              ref={descriptionRef}
              placeholder="記事詳細を入力"
              className="rounded-md px-4 py-2 w-full my-2"
            ></textarea>
            <button className="font-semibold px-4 py-2 shadow-xl bg-slate-200 rounded-lg m-auto hover:bg-slate-100">
              更新
            </button>
            <button 
            className="ml-2 font-semibold px-4 py-2 shadow-xl bg-red-400 rounded-lg m-auto hover:bg-slate-100"
            onClick={handleDelete}
                      >
              削除
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditPost;
