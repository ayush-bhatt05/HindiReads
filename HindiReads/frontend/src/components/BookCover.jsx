import React, { useState } from "react";
import { getImgUrl } from "../utils/getImgUrl";

const palette = {
  business: ["#1A73E8", "#34A853"],
  fiction: ["#673AB7", "#1A73E8"],
  horror: ["#202124", "#EA4335"],
  adventure: ["#34A853", "#FBBC04"],
  romance: ["#EA4335", "#F06292"],
  science: ["#00ACC1", "#1A73E8"],
  "self-help": ["#FBBC04", "#F57C00"],
  biography: ["#795548", "#1A73E8"],
};

const BookCover = ({ book, className = "", imageClassName = "", compact = false }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const coverImage = book?.coverImage;
  const shouldGenerate = !coverImage || coverImage === "generated" || imageFailed;
  const [from, to] = palette[book?.category] || [book?.coverColor || "#1A73E8", "#34A853"];

  if (!shouldGenerate) {
    return (
      <img
        src={getImgUrl(coverImage)}
        alt={book?.title || "Book cover"}
        className={`h-full w-full object-cover ${imageClassName}`}
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div
      className={`book-cover-generated ${className}`}
      style={{
        background: `linear-gradient(145deg, ${book?.coverColor || from}, ${to})`,
      }}
    >
      <div className="relative z-10 ml-3 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide text-white/80">
        <span>{book?.language || "Hindi"}</span>
        <span>{book?.category}</span>
      </div>
      <div className="relative z-10 ml-3">
        <h3 className={`${compact ? "text-base" : "text-2xl"} font-black leading-tight text-white line-clamp-3`}>
          {book?.title}
        </h3>
        <p className="mt-3 text-sm font-semibold text-white/80 line-clamp-2">{book?.author || "Hindi Library"}</p>
      </div>
      <div className="relative z-10 ml-3 flex items-center justify-between text-xs font-bold text-white/75">
        <span>Paperback</span>
        <span>{book?.pages ? `${book.pages} pages` : "Curated"}</span>
      </div>
    </div>
  );
};

export default BookCover;
