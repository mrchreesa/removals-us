import Link from "next/link";
import HeaderSocial from "./header-social-area";

interface props {}

export default function TopToolbar1({}: props) {
  return (
    <div className="header-top dark-bg">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-6 col-lg-6 col-md-12 col-xs-12">
            <div className="contact-info">
              <i className="las la-map-marker" />
              <p>123, Broklyn Street, New York</p>
              <i className="las la-envelope" />
              <p>info@experia.com</p>
              <i className="las la-clock" />
              <p>08.00 AM-09.00 PM</p>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 col-md-12 col-xs-12 text-end">
            <div className="header_top_right">
              <HeaderSocial />
              <div className="quick_link">
                <ul>
                  <li>
                    <Link href="/blog-standard">News &amp; Media</Link>
                  </li>
                  <li>
                    <Link href="/faq">FAQs</Link>
                  </li>
                  <li>
                    <Link href="/quotation">Get Quote</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
