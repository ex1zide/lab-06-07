import "./Courses.css";

interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
}

const courses: Course[] = [
  { id: 1, title: "Introduction to React", instructor: "Dr. Smith", duration: "8 weeks" },
  { id: 2, title: "Advanced TypeScript", instructor: "Prof. Johnson", duration: "6 weeks" },
  { id: 3, title: "Web Development Basics", instructor: "Dr. Williams", duration: "10 weeks" },
  { id: 4, title: "Node.js Fundamentals", instructor: "Prof. Brown", duration: "7 weeks" },
];

function Courses() {
  return (
    <div className="courses-container">
      <h1>Available Courses</h1>
      <ul className="courses-list">
        {courses.map((course) => (
          <li key={course.id} className="course-item">
            <h3>{course.title}</h3>
            <p>Instructor: {course.instructor}</p>
            <p>Duration: {course.duration}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
