import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

import { getCourses } from "../services/courseService";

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

          {loading && (
            <div className="text-center py-5">
              <h3>Loading Courses...</h3>
            </div>
          )}

          {/* Error State */}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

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