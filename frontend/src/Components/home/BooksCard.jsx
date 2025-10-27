import React, { useState } from "react";
import BookSingleCard from "./BookSingleCard";

const BooksCard = ({ books }) => {
   
     
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((item) => {
        return <BookSingleCard key={item._id} books={item}/>
      })}
    </div>
  );
};

export default BooksCard;
