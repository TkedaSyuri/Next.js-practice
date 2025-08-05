import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { BBSData } from "@/app/types";
import { create } from "domain";

interface bbsDataProps {
  bbsData: BBSData
}

const BbsCard = ({bbsData}: bbsDataProps) => {
const {id,username,title,content,createdAt} = bbsData;

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
           {username}
          </CardDescription>
        </CardHeader>
        <CardContent>
         {content}
         {/* {createdAt} */}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Link href={`/bbs-posts/${id}`} className="text-blue-500">
            Read More
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BbsCard;
