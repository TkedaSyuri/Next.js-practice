import React from 'react'
import { getDetailArticle } from '@/blogAPI';
import Image from 'next/image'
import DeleteButton from '@/app/components/DeleteButton';


const Article = async ({ params }: { params: { id: string } }) => {
  const detailArticle = await getDetailArticle(params.id);

  const handleDelete = async () => {
    
  }

  return (
    <div className="max-w-3xl mx-auto p-5">
      <div>
        <Image
          src="/imgs/rocket-launch-g27f6cc26a_1920.jpg"
          width={300}
          height={300}
          alt=""
        />
      </div>
      <h1 className="text-3xl">{detailArticle.title}</h1>
      <div>{detailArticle.content}</div>
      <DeleteButton id={id} />
    </div>
  );
}

export default Article; 