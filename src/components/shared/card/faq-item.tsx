"use client";

import React, { Dispatch, SetStateAction } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
  id: number;
  setShowItem: Dispatch<SetStateAction<number | null>>;
  showItem: number | null;
}

const FaqItem: React.FC<FaqItemProps> = ({
  id,
  question,
  answer,
  setShowItem,
  showItem,
}) => {
  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0 subtitle">
          <button
            className="btn btn-link collapsed"
            type="button"
            onClick={() => setShowItem(id)}
          >
            {question}
          </button>
        </h5>
      </div>

      <div className={`collapse ${id === showItem && "show"}`}>
        <div className="card-body">
          <div className="content">
            <p>{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqItem;
