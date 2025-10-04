import React from "react";
import Link from "next/link";
import FooterSocial from "./footer-social";

function FooterBottom({}) {
	return (
		<div className="footer-bottom">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-xl-3 col-lg-4 col-12">
						<p className="copyright-line">© 2025 Fantastic Moves. All rights reserved.</p>
					</div>
					<div className="col-xl-6 col-lg-5 col-12">
						<p className="privacy">
							<Link href="#">Terms &amp; Conditions</Link> <Link href="#">Privacy Policy</Link> <Link href="#">Delivery Tips</Link>{" "}
						</p>
					</div>
					<div className="col-xl-3 col-lg-3 col-12 text-end">
						<FooterSocial />
					</div>
				</div>
			</div>
		</div>
	);
}

export default FooterBottom;
