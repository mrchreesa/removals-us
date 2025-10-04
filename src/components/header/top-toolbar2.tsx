import Link from "next/link";
import HeaderSocial from "./header-social-area";

export default function TopToolbar2() {
  return (
    <div className="header-top heaader-top-two dark-bg">
      <div className="container">
        <div className="row">
          <div className="col-xl-6 col-lg-6 col-md-12 col-xs-12">
            <div className="hire-info">
              <i className="las la-exclamation-circle" />
              <p>
                Now Hiring: <Link href="/">Senior Delivery Man</Link>
              </p>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-12 col-xs-12 text-end">
            <div className="header_top_right">
              <div className="contact-info">
                <i className="las la-clock" />
                <p>Mon-Sat 09.00 - 06.00</p>
              </div>
              <HeaderSocial />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
