import { IBlog1CardData } from "@/data/blog1-card-seeds";
import React from "react";
import MainBtn from "../button/main-btn";
import Image from "next/image";
import Link from "next/link";

interface Blog1CardProps {
  blog1CardData: IBlog1CardData;
}
function Blog1Card({ blog1CardData }: Blog1CardProps) {
  return (
    <div className="blog-wrap">
      <div className="blog-content">
        <div className="blog-meta">
          <div className="blog-date">
            <span>{blog1CardData.date}</span>
          </div>
        </div>
        <div className="blog-title">
          <h5>{blog1CardData.title}</h5>
        </div>
        <div className="blog-img-wrap">
          <div className="blog-img">
            <Image
              src={blog1CardData.src}
              alt={blog1CardData.alt}
              width={346}
              height={231}
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
          <div className="blog-cat">
            <Link href={blog1CardData.href}>{blog1CardData.chip1}</Link>
            <Link href={blog1CardData.href}> {blog1CardData.chip2}</Link>
          </div>
        </div>
        <div className="blog-desc">
          <p>{blog1CardData.desc}</p>
        </div>
        <div className="blog-more">
          <MainBtn
            href={blog1CardData.href}
            text="Read More"
            className="border-btn"
          />
        </div>
      </div>
    </div>
  );
}

export default Blog1Card;
