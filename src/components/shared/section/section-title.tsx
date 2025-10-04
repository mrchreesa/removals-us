import React from "react";
interface SectionTitleProps {
  title?: string;
  subTitle?: string;
  className?: string;
  textColor?: string;
}
function SectionTitle({
  title,
  subTitle,
  className,
  textColor,
}: SectionTitleProps) {
  return (
    <div className={`section-title ${className ? className : ""}`}>
      <p>{subTitle}</p>
      <h2 className={`${textColor ? textColor : ""}`}>{title}</h2>
    </div>
  );
}

export default SectionTitle;
