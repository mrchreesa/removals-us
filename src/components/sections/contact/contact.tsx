import Map from "@/components/shared/map/map";
import React from "react";

function Contact({}) {
  return (
    <div>
      <Map />
      <div className="contact-page section-padding pb-50">
        <div className="container">
          <div className="row gx-5">
            <div className="col-lg-5">
              <div className="contact-wrap">
                <div className="contact-inner">
                  <div className="contact-headline">
                    <h3>Get Quatation for Delivery & Parcel Service?</h3>
                  </div>
                  <div className="contact-meta-info">
                    <div className="contact-single-info">
                      <i className="las la-map-marker-alt"></i>
                      <h6>Address</h6>
                      <p>248, Park Street Avenue, NY, USA </p>
                    </div>
                    <div className="contact-single-info">
                      <i className="las la-phone"></i>
                      <h6>Phone</h6>
                      <p>+14-127893 </p>
                      <p>+12-356786</p>
                    </div>
                    <div className="contact-single-info">
                      <i className="las la-envelope"></i>
                      <h6>Mail</h6>
                      <p>support@experia.com </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="section-title">
                <p>Let's Get In Touch</p>
                <h2>Send Us a Message</h2>
              </div>
              <p>
                Pleas put up a topic below reated to your inquiry. If you dont
                find what you need fill out our contract form. For all enquiries
                please mail us using the below
              </p>
              <div className="contact_form">
                <form
                  action="/inc/sendemail.php"
                  name="contact-form"
                  id="contactForm"
                  method="POST"
                  className="comment-one_form contact-form-validated"
                  noValidate
                >
                  <div className="row">
                    <div className="col-xl-6">
                      <div>
                        <input
                          type="text"
                          placeholder="Your Name"
                          name="name"
                        />
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address"
                          name="email"
                        />
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div>
                        <input
                          type="text"
                          placeholder="Phone Number"
                          name="phone"
                        />
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div>
                        <input
                          type="text"
                          placeholder="Subject"
                          name="Subject"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-12">
                      <div>
                        <textarea
                          name="message"
                          placeholder="Write a Message"
                        />
                      </div>
                      <button
                        type="submit"
                        name="submit"
                        className="main-btn primary"
                      >
                        Send Message<i className="las la-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
