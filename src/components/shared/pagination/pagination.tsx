import Link from "next/link";
import React from "react";

function Pagination({}) {
  return (
    <div className="pagination-block  text-center ">
      <Link className="page-numbers" href="/blog-grid">
        1
      </Link>
      <Link className="page-numbers current" href="/blog-grid">
        2
      </Link>
      <Link className="next page-numbers" href="/blog-grid-2">
        <i className="las la-arrow-right"></i>
      </Link>
    </div>
  );
}

export default Pagination;
