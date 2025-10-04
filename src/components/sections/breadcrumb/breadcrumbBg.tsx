import MainBtn from "@/components/shared/button/main-btn";
import Link from "next/link";
import React from "react";
interface BreadcrumbProps {
	href: string;
	btnText: string;
	bgClass: string;
}
function Breadcrumb({ href, btnText, bgClass }: BreadcrumbProps) {
	return (
		<div>
			<div className={`breadcrumb-area ${bgClass}`}>
				<div className="overlay"></div>
				<div className="container">
					<div className="row">
						<div className="col-lg-6">
							<div className="breadcrumb-title">
								<MainBtn href={href} text={btnText} className="primary -mt-0.5" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Breadcrumb;
