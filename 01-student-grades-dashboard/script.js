const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // grade defaults to 0 
];

const addListItems = (id, items) => {
  const ul = document.getElementById(id);
  if (!ul) return;
  ul.append(...items.map(text => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
};

const displayStudent = ({ name, grade = 0 }) => `Student: ${name}, Grade: ${grade}`;

addListItems("uppercase-names", students.map(s => s.name.toUpperCase()));

addListItems(
  "top-students",
  students
    .filter(s => (s.grade ?? 0) >= 85)
    .map(s => `${s.name} - ${s.grade ?? 0}`)
);

const avg =
  (students.reduce((sum, s) => sum + (s.grade ?? 0), 0) / students.length)
    .toFixed(2);

document.getElementById("average-grade").textContent = avg;

addListItems("all-students", students.map(displayStudent));
