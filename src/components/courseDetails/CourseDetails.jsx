import React from "react";
import "./CourseDetails.css";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Footer from "../footer/Footer";
import AllFreeRecipes from "../allFreeRecipes/AllFreeRecipes";
import ContactUs from "../contactUs/ContactUs";

const CourseDetails = () => {
  
  const courses = useSelector(state => state.allCourses.allCourses);
  const { id } = useParams();
  const course = courses.find(course => course.id === +id);
  
  return (
    <>
      <div className="backgroundImgOfCourse">
        <div className="container">
          <div className="content">
            <h1>Course Details</h1>
            <p>
              Home // <span>Courses</span>
            </p>
          </div>
        </div>
      </div>
      <div className="courseContainer-fluid bg-white py-10">
        <div className="w-[80%] flex flex-col lg:flex-row justify-between gap-10 mx-auto">
          <div className="w-[100%] lg:w-[35%] xl:w-[25%] flex flex-col gap-10">
            <div className=" p-5 bg-[#FFF2F2] rounded-sm shadow-md">
              <h2 className="text-center font-bold text-[1.8rem] font-[Poppins]">$ {course.productPrice}</h2>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-user"></i>
                  <span className="text-black">Instructor</span>
                </div>
                <div className="text-[#00000080]">{course.Instructor}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-regular fa-clock"></i>
                  <span className="text-black">duration</span>
                </div>
                <div className="text-[#00000080]">{course.duration}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-video"></i>
                  <span className="text-black">lectures</span>
                </div>
                <div className="text-[#00000080]">{course.lectures}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-chart-simple"></i>
                  <span className="text-black">level</span>
                </div>
                <div className="text-[#00000080]">{course.level}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-globe"></i>
                  <span className="text-black">language</span>
                </div>
                <div className="text-[#00000080]">{course.language}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />
              <p className="flex justify-between items-center mt-3 !font-[Poppins]">
                <div className="flex items-center gap-4">
                  <i className="fa-regular fa-file-lines"></i>
                  <span className="text-black">certificate</span>
                </div>
                <div className="text-[#00000080]">{course.certificate}</div>
              </p>
              <hr className="text-[#f99106] opacity-30" />

              <button className="w-full bg-[#f99106] text-white py-3 text-[1.3rem] font-semibold rounded-full mt-5 hover:bg-[#ffa125]">Enroll now</button>
            </div>
            <div className="flex flex-col gap-5">
              <h1 style={{ fontFamily: "Yeseva One" }} className="text-[1.7rem] md:text-[1.9rem]">Share Course:</h1>
              <div className="flex items-center gap-6 text-[1.7rem] text-[#8a8a8a]">
                <i className="fa-brands fa-linkedin cursor-pointer hover:text-blue-500"></i>
                <i className="fa-brands fa-facebook-f cursor-pointer hover:text-blue-700"></i>
                <i className="fa-brands fa-square-instagram cursor-pointer hover:text-pink-500"></i>
                <i className="fa-brands fa-skype cursor-pointer hover:text-blue-600"></i>
              </div>
            </div>
          </div>
          <div className="w-[100%] lg:w-[60%] xl:w-[70%] flex justify-between flex-col gap-4">
            <img className="h-[350px] w-full object-cover rounded-t-xl" src={course.productImg} alt="" />
            <h1 style={{ fontFamily: "Yeseva One" }} className="text-2xl md:text-3xl">{course.productName}</h1>
            <div className="flex flex-col flex-wrap md:flex-row gap-3 justify-between md:items-center">
              <div className="flex items-center gap-3">
                <img className="h-[35px] w-[35px] rounded-full object-cover" src={course.userProfile} alt="" />
                <p className="text-[0.9rem] font-[Poppins]"><span className="text-[#717171]">By</span>: {course.studentName}</p>
              </div>
              <div className="flex items-center gap-2 text-[1.1rem]">
                <p className="text-[#f99106]">{course.enrolledStudents}</p>
                <p className="text-[#717171]">Enrolled Students</p>
              </div>
              <div className="flex items-center gap-2 text-[1.3rem]">
                <p style={{ color: "#f99106" }}>{course.rating}</p>
                <div className="text-[#f99106] flex items-center">
                  <p>&#x2605;</p>
                  <p>&#x2605;</p>
                  <p>&#x2605;</p>
                  <p>&#x2605;</p>
                  <p>&#x2606;</p>
                </div>
                <p className="text-[#949494ff]">(2,002)</p>
              </div>
            </div>
            <h1 className="w-full shadow-md py-2 rounded-sm bg-[#fff2f2] text-2xl md:text-3xl text-center" style={{ fontFamily: "Yeseva One" }}>Details</h1>
            <div className="font-[Poppins] flex flex-col lg:flex-row justify-between gap-2 items-center w-[100%]">
              <div className="flex flex-col items-start justify-between gap-6 h-full w-full lg:w-[45%]">
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details1}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details2}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details3}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details4}</p>
                </div>
              </div>
              <div className="flex items-start justify-between h-full flex-col gap-6 w-full lg:w-[45%]">
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details5}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details6}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details7}</p>
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-[8%]">
                    <p className="bg-[#ff9106] h-[25px] w-[25px] flex justify-center items-center rounded-full text-white text-[0.7rem]"><i className="fa-solid fa-arrow-right"></i></p>
                  </div>
                  <p className="w-[90%] text-[1.2rem] xl:text-[1.5rem]">{course.details8}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fff2f2] text-center py-6 text-3xl" style={{fontFamily:"Yeseva One"}}>Course Include in this collection</div>
      <AllFreeRecipes/>
      <div className="bg-[#fff2f2]">
        <ContactUs/>
      </div>
      <Footer/>
    </>
  );
};

export default CourseDetails;
