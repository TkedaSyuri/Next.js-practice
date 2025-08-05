import { NextResponse } from "next/server";
import { resolve } from "path";

export interface Task {
    id: number;
    name: string
}

const tasks: Task[] = [
    {id:1 , name:"おおえのたかゆき"},
    {id:2 , name:"むらまこ"},
    {id:3 , name:"バトラ"}
]

const sleep = (ms:number): Promise<void> => new Promise((resolve)=>setTimeout(resolve,ms))


export const GET = async ()=>{
    await sleep(3000)
    return NextResponse.json({tasks},{
        status: 200
    })

}

export const daynamic = 'force-dynamic';