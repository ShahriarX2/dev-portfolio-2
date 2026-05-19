import Navbar from "@/components/layout/Navbar";
import ContactCTA from "@/components/sections/ContactCTA";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import Container from "@/components/ui/Container";
import React from "react";

const Home = () => {
  return (
    <>
      <Hero />
      <TechStack />
      <FeaturedProjects />
      <ContactCTA />
    </>
  );
};

export default Home;
