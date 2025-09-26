import React from "react";
import Section1 from "../section 1/Section1";
import Feachured from "../feachured/Feachured";
import Recipes from "../recipes/Recipes";
import HealthyRecipes from "../healthyRecipes/HealthyRecipes";
import ReadOurPost from "../readOurPost/ReadOurPost";
import RecentReview from "../recentReview/RecentReview";
import ContactUs from "../contactUs/ContactUs";
import Footer from "../footer/Footer";
// import { useSelector } from "react-redux";

const Home = () => {
    // const allCourses = useSelector(state=>state.allCourses.allCourses);
    // console.log(allCourses,'allcourses');
  return (
    <>
      <Section1 />
      <Feachured />
      <Recipes />
      <HealthyRecipes />
      <ReadOurPost />
      <RecentReview />
      <ContactUs />
      <Footer />
    </>
  );
};

export default Home;
