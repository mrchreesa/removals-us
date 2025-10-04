import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import Contact from "@/components/sections/contact/contact";
import React from "react";

function ContactPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="contact-bg"
        title="Contact"
        desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum."
        href="/services"
        btnText="Our Services"
      />
      <Contact />
    </div>
  );
}

export default ContactPage;
