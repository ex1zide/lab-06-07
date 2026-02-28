import { Link, useSearchParams } from "react-router-dom";
import { courses } from "./data";
import "./Courses.css";

function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get("sort") || "asc";

  const sorted = [...courses].sort((a, b) =>
    sortOrder === "desc"
      ? b.title.localeCompare(a.title)
      : a.title.localeCompare(b.title)
  );

  const toggleSort = () => {
    setSearchParams({
      sort: sortOrder === "asc" ? "desc" : "asc",
    });
  };

  return (
    <div className="courses-container">
      <h1>Available Courses</h1>
      <button onClick={toggleSort} className="sort-button">
        Sort: {sortOrder.toUpperCase()}
      </button>
      <ul className="courses-list">
        {sorted.map((course) => (
          <li key={course.id} className="course-item">
            <Link to={`/courses/${course.id}`} className="course-link">
              {course.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
