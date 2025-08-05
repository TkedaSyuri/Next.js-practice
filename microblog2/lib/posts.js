import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "posts");

//mdファイルを取り出す
export function getPostsData() {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, ""); //ファイル名

    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");

    const matterResults = matter(fileContents);

    //idとデータを返す
    return {
      id,
      ...matterResults.data,
    };
  });
  return allPostsData;
}

//getStaticPathで使う関数 pathを取得する
export function getAllPostsIds() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, ""), //ファイル名
      },
    };
  });
}

//idに基づいてブログ投稿データを返す関数
export async function getPostData(id) {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContent = fs.readFileSync(fullPath, "utf8");

  const matterResults = matter(fileContent);
    const blogContent = await remark()
        .use(html)
        .process(matterResults.content);
    
    const blogContentHTML = blogContent.toString();

    return {
        id,
        blogContentHTML,
        ...matterResults.data
    };
}
