import { navMenuData } from "@/data/nav-menu-seeds";
import HeaderLogo from "./header-logo";
import NavMenu from "./nav-menu";
import HeaderSearch from "./header-search";
import TopToolbar2 from "./top-toolbar2";
import useSticky from "@/hooks/useSticky";

interface props {}
export default function Header2({}: props) {
	const isSticky = useSticky(50);
	return (
		<div className="header-area absolute-header">
			<div id="sticky-wrapper" className={` sticky-wrapper  ${isSticky && " is-sticky"}`} style={{ height: "100px" }}>
				<div className="sticky-area">
					<div className="navigation">
						<div className="container-fluid">
							<div className="header-inner-box">
								<HeaderLogo src="/img/logo.png" />
								<NavMenu navMenuData={navMenuData} />
								{/* <HeaderSearch /> */}
								<div className="contact-info">
									<i className="las la-phone" /> Call Us: <br />
									<span>+80 125 880 266</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
