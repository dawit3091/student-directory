import { useState } from "react";

import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";

import Header from "./components/Header";
import "./App.css";

const initialStudents = [
  { studentId: "UGR/36694/17", name: "dawit Amare", email: "dawita471@gmail.com",
    course: "Software Engineering", avatar: "https://i.pravatar.cc/100?img=1" },
  { studentId: "UGR/12345/18", name: "Sara Tesfaye", email: "sara@gmail.com",
    course: "electrical school", avatar: "https://i.pravatar.cc/100?img=5" },
  { studentId: "UGR/67890/19", name: "Hana Alemu", email: "hana@gmail.com",
    course: "pre engineering", avatar: "https://i.pravatar.cc/100?img=9" },
    { studentId: "UGR/36687/17", name: "yosef branu", email: "john@gmail.com",
    course: "Computer Science", avatar: "https://i.pravatar.cc/100?img=13" },
    { studentId: "UGR/36694/17", name: "Robel bran", email: "robelbran@gmail.com",
    course: "Software Engineering", avatar: "https://i.pravatar.cc/100?img=14" },
    { studentId: "UGR/36694/17", name: "Abel Tesfaye", email: "abel@gmail.com",
    course: "Software Engineering", avatar: "https://i.pravatar.cc/100?img=12" }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const query = search.toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
  );

  return (
    <>
     <Header count={filteredStudents.length} />
      <SearchBar search={search} onSearchChange={setSearch} />
      <StudentList students={filteredStudents} />
    </>
  );
}
export default App;