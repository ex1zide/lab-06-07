import { useParams, useLoaderData } from "react-router-dom";
import { Course } from "./data";
import "./CourseDetail.css";

function CourseDetail() {
  const { id } = useParams();
  const { course } = useLoaderData() as { course: Course };

  return (
    <div className="course-detail">
      <h1>{course.title}</h1>
      <p className="instructor">Instructor: {course.instructor}</p>
      <p className="description">{course.description}</p>
      <p className="route-info">Route ID parameter: {id}</p>
    </div>
  );
}

export default CourseDetail;
