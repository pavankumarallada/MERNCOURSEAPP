import { Link } from "react-router-dom";

function CourseCard({ course }) {

  return (
    <div className="col-md-4 mb-4">

      <div className="card h-100">

        <div className="card-body">

          <h5>{course.title}</h5>

          <p>{course.description}</p>

          <Link
            to={`/course/${course.id}`}
            className="btn btn-primary"
          >
            View Course
          </Link>

        </div>

      </div>

    </div>
  );
}

export default CourseCard;