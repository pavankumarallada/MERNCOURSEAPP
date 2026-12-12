function CourseCard({ course }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card">
        <div className="card-body">
          <h5>{course.title}</h5>

          <p>{course.description}</p>

          <button className="btn btn-primary">
            View Course
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;