"use client"



import React from 'react'

const Error = ({ reset }:{reset: () => void }) => {
  return (
    <div className="bg-red-100 border-l-4 border-green-500 text-green-700 mt-4 rounded shadow-md max-w-md mx-auto p-2">
      <h3 className="font-bold mb-2 ">エラーが発生しました</h3>
      <button
        onClick={() => reset()}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition duration-200 "
      >
        もう一度試す
      </button>
    </div>
  );
}

export default Error