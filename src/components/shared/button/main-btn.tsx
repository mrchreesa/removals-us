import Link from "next/link";
import React from "react";

interface MainBtnProps {
	href?: string;
	text: string;
	className?: string;
	onClick?: () => void;
	type?: "button" | "submit" | "reset";
	disabled?: boolean;
}

function MainBtn({ href, text, className, onClick, type = "button", disabled }: MainBtnProps) {
	if (href) {
		return (
			<div>
				<Link href={href} className={`main-btn ${className}`}>
					{text}
					<i className="las la-arrow-right"></i>
				</Link>
			</div>
		);
	}

	return (
		<div>
			<button type={type} onClick={onClick} disabled={disabled} className={`main-btn ${className}`}>
				{text}
			</button>
		</div>
	);
}

export default MainBtn;
