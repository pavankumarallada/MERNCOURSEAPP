import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

import { getCourses } from "../services/courseService";

function HomePage() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const fetchCourses = async () => {
      try {

        const data = await getCourses();

        setCourses(data);

      } catch (error) {

        console.log(error);

      }
    };

    fetchCourses();

  }, []);

  return (
    <div
      className="d-flex flex-column"
      style={{ minHeight: "100vh" }}
    >
      <Navbar />

      <main className="flex-grow-1">
        <Hero />

        <div className="container mt-5">

          <h2 className="mb-4">
            Featured Courses
          </h2>

          <div className="row">

            {courses.map((course) => (

              <CourseCard
                key={course.id}
                course={course}
              />

            ))}

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;