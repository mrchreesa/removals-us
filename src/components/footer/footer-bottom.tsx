import React from "react";
import FooterSocial from "./footer-social";

function FooterBottom({}) {
	return (
		<div className="footer-bottom">
			<div className="container">
				<div className="row justify-content-center align-items-center">
					<div className="col-xl-6 col-lg-6 col-12 text-center text-lg-start">
						<p className="copyright-line mb-0">© 2026 Fantastic Moves. All rights reserved.</p>
					</div>
					<div className="col-xl-6 col-lg-6 col-12 text-center text-lg-end mt-3 mt-lg-0">
						<FooterSocial />
					</div>
				</div>
			</div>
		</div>
	);
}

export default FooterBottom;
