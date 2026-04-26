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
								{/* Mobile Call Button - visible only on mobile */}
								<a href="tel:+13125550198" className="md:!hidden !flex items-center justify-center !text-gray-300 transition-colors flex-shrink-0 ml-auto mr-2" style={{ cursor: "pointer" }} aria-label="Call us">
									<span className="text-xs sm:text-sm mr-1 whitespace-nowrap">Instant Estimate</span>
									<i className="las la-phone text-xl sm:text-2xl" />
								</a>
								<NavMenu navMenuData={navMenuData} />
								{/* <HeaderSearch /> */}
								{/* Desktop Call Button - hidden on mobile */}
								<a href="tel:+13125550198" className="contact-info hidden lg:flex transition-all duration-300 hover:scale-105 hover:opacity-80" style={{ cursor: "pointer" }}>
									<i className="las la-phone -ml-8" /> Instant Estimate
									<br />
									<span>(312) 555-0198</span>
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
