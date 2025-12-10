// src/app/api/students/route.js

let students = [
  { id: 1, name: "John Doe", email: "john@mail.com", city: "Jakarta" },
  { id: 2, name: "Sarah Lee", email: "sarah@mail.com", city: "Bandung" },
];

export async function GET() {
  return Response.json(students);
}

export async function POST(request) {
  const { name, email, city } = await request.json();

  const newStudent = {
    id: Date.now(),
    name,
    email,
    city,
  };

  students.push(newStudent);

  return Response.json(
    { message: "Student added", student: newStudent },
    { status: 201 }
  );
}
