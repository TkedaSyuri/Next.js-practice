"use client";

import React from "react";

const Error = ({reset}: {reset : () =>void}) => {
    return (
        <div>
     <div className="bg-red-500 border-l-1 border-red-700 text-black mb-5">
        <h3>エラーが発生しました</h3>
    </div>
        <button onClick={()=>reset()} >もう一度試す</button>
        </div>
    )
};

export default Error;
