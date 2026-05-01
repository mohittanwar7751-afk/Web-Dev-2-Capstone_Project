// A simple movie placeholder poster for fallback
import React from "react";

export default function PosterPlaceholder({ title }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-300 text-center p-4">
      <span className="block w-full">
        <span className="text-2xl font-bold">🎬</span>
        <br />
        <span className="text-base font-semibold">{title}</span>
        <br />
        <span className="text-xs">Poster Not Available</span>
      </span>
    </div>
  );
}
