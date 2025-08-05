import React from "react";
import BbsCard from "./BbsCard";
import { BBSData } from "@/app/types";

 interface BBSAllDataprops {
 bbsAllData: BBSData[];
}

const BbsCardList = ({bbsAllData}: BBSAllDataprops) => {
  return (
    <div  className="grid lg:grid-cols-3 px-4 py-4 gap-4 ">
      {bbsAllData.map((bbsData: BBSData)=>(
        <BbsCard key={bbsData.id} bbsData={bbsData} />
      ))}
    </div>
  );
};

export default BbsCardList;
