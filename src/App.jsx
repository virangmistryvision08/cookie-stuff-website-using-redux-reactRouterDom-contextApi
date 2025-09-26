import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Nav from "./components/nav/Nav";
import Home from "./components/home/Home";
import AllCourses from "./components/allCourses/AllCourses";
import ContactUsUI from "./components/contactUsUI/ContactUsUI";
import AllPosts from "./components/allPosts/AllPosts";
import SinglePost from "./components/singlePost/SinglePost";
import { ThemeProvider } from "./context/themeContext";
import ScrollToTop from "./components/ScrollToTop";
import CourseDetails from "./components/courseDetails/CourseDetails";
import PageNotFoud from "./components/PageNotFoud";

function App() {
  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
      <ScrollToTop />
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Navigate to="/" />} />
            <Route path="/all-courses" element={<AllCourses />} />
            <Route path="/all-courses/:id" element={<CourseDetails />} />
            <Route path="/contact-us" element={<ContactUsUI />} />
            <Route path="/posts" element={<AllPosts />} />
            <Route path="/posts/:id" element={<SinglePost />} />
            <Route path="*" element={<PageNotFoud/>} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}

export default App;
