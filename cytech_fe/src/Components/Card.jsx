import React from "react";

const Card = ({ title, total }) => {
  return (
    <div className="bg-white shadow-1xl p-5">
      <div className="text-LG text-gray-400 mb-2 font-bold">{title}</div>
      <div className="text-4xl font-bold">{total}</div>
    </div>
  );
};

export default Card;
