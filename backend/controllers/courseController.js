const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn React from Scratch",
    price: 999
  },
  {
    id: 2,
    title: "Node.js Mastery",
    description: "Build APIs with Express",
    price: 1499
  },
  {
    id: 3,
    title: "MongoDB Essentials",
    description: "Learn NoSQL Databases",
    price: 799
  },
  {
    id: 4,
    title: "MERN Stack",
    description: "Learn the MERN Stack",
    price: 1999
  }
];

export const getCourses = (req, res) => {
  res.status(200).json(courses);
};

export const getCourseById = (req, res) => {

  const courseId = Number(req.params.id);

  const course = courses.find(
    (course) => course.id === courseId
  );

  if (!course) {
    return res.status(404).json({
      message: "Course Not Found"
    });
  }

  res.status(200).json(course);
};