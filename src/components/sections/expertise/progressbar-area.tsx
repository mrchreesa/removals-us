import { IProgressType, ProgressTypeData } from "@/data/expertise-seed";
import useInViewport from "@/hooks/useInViewport";
import React, { useEffect, useRef, useState } from "react";

const ProgressBarArea: React.FC = () => {
  return (
    <div className="progress-bar-area">
      {ProgressTypeData.map((item, index) => (
        <ProgressBar key={index} item={item} />
      ))}
    </div>
  );
};

const ProgressBar: React.FC<{ item: IProgressType }> = ({ item }) => {
  const { ref, isInViewport } = useInViewport({ threshold: 0.5 });
  const [fillWidth, setFillWidth] = useState(0);
  const [tipPosition, setTipPosition] = useState(0);

  useEffect(() => {
    if (isInViewport) {
      setFillWidth(item.progress);
      setTipPosition(item.progress);
    } else {
      setFillWidth(0);
      setTipPosition(0);
    }
  }, [isInViewport, item.progress]);

  return (
    <div
      className="single-bar-item"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <h6 className="text-white">{item.progressArea}</h6>
      <div
        id={`bar${item.progressArea.replace(/\s+/g, "-").toLowerCase()}`}
        className="barfiller"
      >
        <span className="tip" style={{ left: `${tipPosition}%` }}>
          {item.progress}%
        </span>
        <span className="fill" style={{ width: `${fillWidth}%` }}></span>
      </div>
    </div>
  );
};

export default ProgressBarArea;
