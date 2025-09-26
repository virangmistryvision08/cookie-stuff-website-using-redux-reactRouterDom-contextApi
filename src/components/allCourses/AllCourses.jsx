import React from "react";
import { useSelector } from "react-redux";
import Card from "../card/Card";
import styles from "./AllCourses.module.css";
import Title from "../title/Title";
import Footer from "../footer/Footer";
import ContactUs from "../contactUs/ContactUs";

const AllCourses = () => {
  const allCourses = useSelector((state) => state.allCourses.allCourses);
  return (
    <>
      <div id={styles.main}>
        <div id={styles.container_fluid}>
          <div id={styles.container}>
            <Title
              text="All Courses"
              content1="We Specialise in organising Professional"
              content2="Traning Courses"
            />

            <div id={styles.cardContainer}>
              {allCourses.map((card) => {
                return (
                  <Card
                    key={card.id}
                    
                    courseId={card.id}
                    src={card.productImg}
                    name={card.productName}
                    price={card.productPrice}
                    course={card.course}
                    product={card}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <ContactUs/>
      <Footer />
    </>
  );
};

export default AllCourses;
