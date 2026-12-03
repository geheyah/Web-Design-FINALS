import React from "react";

export default function CategoryIcon({ type }) {
  const props = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    sparkle: <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
    leaf: <><path d="M20 4C11 4 5 8 5 14a5 5 0 0 0 5 5c6 0 10-6 10-15Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
    cup: <><path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9Z" /><path d="M17 11h1a3 3 0 0 1 0 6h-2M8 3v3M12 2v4" /></>,
    sprout: <><path d="M12 21v-9" /><path d="M12 14c-5 0-8-3-8-8 5 0 8 3 8 8ZM12 17c0-5 3-8 8-8 0 5-3 8-8 8Z" /></>,
    book: <><path d="M5 4h5a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H5V4Z" /><path d="M19 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3V4Z" /></>,
  };
  return <svg {...props}>{paths[type]}</svg>;
}
