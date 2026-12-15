import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { getCourseById }
from "../services/courseService";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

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
  return <Loading />;
}

 if (error) {
  return (
    <ErrorMessage
      message={error}
    />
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