import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { getCourseById }
from "../services/courseService";

function CourseDetailsPage() {

  const { id } = useParams();

  const [course, setCourse] =   useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =   useState("");

  useEffect(() => {

    const fetchCourse =
      async () => {

      try {

        const data =
          await getCourseById(id);

        setCourse(data);

      } catch (error) {

        setError(
          "Failed to load course"
        );

      } finally {

        setLoading(false);

      }
    };

    fetchCourse();

  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5">
        <h2>
          Loading Course...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">

        <div className=
        "alert alert-danger">

          {error}

        </div>

      </div>
    );
  }

  return (
   <div className="container mt-5">

  <div className="card">

    <div className="card-body">

      <h1>
        {course.title}
      </h1>

      <p>
        {course.description}
      </p>

      <h4>
        Price: ₹{course.price}
      </h4>

    </div>

  </div>

</div>
  );
}

export default CourseDetailsPage;