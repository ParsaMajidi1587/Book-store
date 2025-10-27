import React from "react";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";
import { AiOutlineClose } from "react-icons/ai";

const BookModal = ({ books, onclose }) => {
   
   console.log(books);
   
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center"
      onClick={onclose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[500px] max-w-full bg-white rounded-xl p-6 relative shadow-lg"
      >
        <AiOutlineClose
          className="text-3xl text-red-600 absolute top-3 left-3 cursor-pointer hover:text-red-800 transition"
          onClick={onclose}
        />
        <h2 className="absolute top-3 right-3 px-4 py-1 bg-red-300 rounded-lg font-semibold text-gray-700">
          {books.publishedYear}
        </h2>
        <div className="mt-10 flex flex-col items-center text-center space-y-4">
          <h4 className="text-gray-500 text-sm">{books._id}</h4>

          <div className="flex items-center gap-x-2">
            <PiBookOpenTextLight className="text-red-400 text-2xl" />
            <h2 className="text-xl font-semibold">{books.title}</h2>
          </div>

          <div className="flex items-center gap-x-2">
            <BiUserCircle className="text-red-400 text-2xl" />
            <h2 className="text-lg">{books.author}</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
