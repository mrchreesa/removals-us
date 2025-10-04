import React from "react";

interface FaqItemProps {
  question: string;
  answer: string;
  id: number;
  expanded?: boolean;
}

const FaqItem: React.FC<FaqItemProps> = ({ id, question, answer, expanded = false, }) => {
  return (
    <div className="card">
      <div className="card-header" id={`heading${id}`}>
        <h5 className="mb-0 subtitle">
          <button
            className="btn btn-link collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#collapse${id}`}
            aria-expanded="false"
            aria-controls={`collapse${id}`}
          >
            {question}
          </button>
        </h5>
      </div>

      <div
        id={`collapse${id}`}
        className={`collapse ${expanded ? "show" : ""}`}
        aria-labelledby={`heading${id}`}
        data-parent="#accordionFaq"
      >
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
