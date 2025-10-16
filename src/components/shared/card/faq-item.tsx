"use client";

import React, { Dispatch, SetStateAction } from "react";

interface FaqItemProps {
	question: string;
	answer: string;
	id: number;
	setShowItem: Dispatch<SetStateAction<number | null>>;
	showItem: number | null;
}

const FaqItem: React.FC<FaqItemProps> = ({ id, question, answer, setShowItem, showItem }) => {
	const isOpen = id === showItem;

	const handleToggle = () => {
		setShowItem(isOpen ? null : id);
	};

	return (
		<div className="card">
			<div className="card-header">
				<h5 className="mb-0 subtitle">
					<button className={`btn btn-link ${!isOpen ? "collapsed" : ""}`} type="button" onClick={handleToggle} aria-expanded={isOpen}>
						{question}
					</button>
				</h5>
			</div>

			{isOpen && (
				<div className="card-body">
					<div className="content">
						<p>{answer}</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default FaqItem;
