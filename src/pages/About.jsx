import React from "react";
import BlogsComp from "../components/Blogs/BlogsComp";
import Location from "../components/Location/Location";

const About = () => {
  return (
    <>
      <div className="container pt-14">
        <div className="py-10">
          <h1 className=" my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
            About us
          </h1>
          <p>
  We are passionate about helping travelers explore the world with comfort,
  confidence, and unforgettable experiences. Our mission is to make travel
  simple, enjoyable, and accessible by offering carefully planned tour
  packages, reliable services, and personalized travel solutions. Whether
  you dream of relaxing on beautiful beaches, discovering historical
  landmarks, or experiencing vibrant cultures, our team works to turn every
  journey into a memorable adventure.
</p>
<br />
<p>
  With a strong focus on customer satisfaction, we provide complete travel
  support including destination planning, accommodation booking,
  transportation arrangements, and guided experiences. Our goal is not just
  to help you reach a destination, but to create meaningful travel moments
  that stay with you long after your trip ends. Travel with us and discover
  the world in a smarter, safer, and more exciting way.
</p>
        </div>
      </div>
      <Location />
      <BlogsComp />
    </>
  );
};

export default About;
