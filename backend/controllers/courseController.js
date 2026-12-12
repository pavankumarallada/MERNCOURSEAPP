export const getCourses = (req, res) => {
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

  res.status(200).json(courses);
};