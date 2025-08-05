import BbsCardList from "@/components/layouts/BbsCardList";
import { BBSData } from "./types";

async function getBBSAllData() {
  const response = await fetch("http://localhost:3000/api/post",{
    cache: "no-store"
  });

const bbsAllData = await response.json();
return bbsAllData;
}

export default  async function Home() {
const bbsAllData: BBSData[] = await getBBSAllData();
  return (
    <main >
      <BbsCardList  bbsAllData = {bbsAllData} />
    </main>
  );
}
