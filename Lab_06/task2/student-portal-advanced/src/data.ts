export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to React",
    instructor: "Dr. Smith",
    description: "Learn the fundamentals of React including components, props, and state management.",
  },
  {
    id: 2,
    title: "Advanced TypeScript",
    instructor: "Prof. Johnson",
    description: "Master TypeScript with advanced types, generics, and type inference.",
  },
  {
    id: 3,
    title: "Web Development Basics",
    instructor: "Dr. Williams",
    description: "HTML, CSS, and JavaScript fundamentals for beginners.",
  },
  {
    id: 4,
    title: "Node.js Fundamentals",
    instructor: "Prof. Brown",
    description: "Server-side JavaScript with Node.js and Express framework.",
  },
];

export function getCourseById(id: number): Course | undefined {
  return courses.find((course) => course.id === id);
}
