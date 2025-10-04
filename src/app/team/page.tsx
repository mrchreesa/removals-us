import Breadcrumb from "@/components/sections/breadcrumb/breadcrumb";
import TeamCards from "@/components/sections/team/team-cards";
import React from "react";

function TeamPage({}) {
  return (
    <div>
      <Breadcrumb
        bgClass="team-bg"
        title="Team"
        desc="We delivery products Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse provident explicabo atque numquam enim debitis earum minus, perferendis sed ipsum."
        href="/services"
        btnText="Our Services"
      />
      <TeamCards />
    </div>
  );
}

export default TeamPage;
