import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

import { getCourses } from "../services/courseService";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function HomePage() {
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();

        setCourses(data);
      } catch (error) {
        console.error(
          "Failed to fetch courses:",
          error
        );

        setError("Failed to load courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div
      className="d-flex flex-column min-vh-100"
    >
      <Navbar />

      <main className="flex-grow-1">
        <Hero />

        <div className="container mt-5">
          <h2 className="mb-4">
            Featured Courses
          </h2>

          {/* Loading State */}

          {loading && <Loading />}

          {/* Error State */}

          {error && (<ErrorMessage   message={error} />)}

          {/* Empty State */}

          {!loading &&
            !error &&
            courses.length === 0 && (
              <div className="alert alert-info">
                No Courses Available
              </div>
            )}

          {/* Courses Section */}

          {!loading &&
            !error &&
            courses.length > 0 && (
              <div className="row">
                {courses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                  />
                ))}
              </div>
            )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;