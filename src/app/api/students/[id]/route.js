// src/app/api/students/[id]/route.js

let students = [
  { id: 1, name: "John Doe", email: "john@mail.com", city: "Jakarta" },
  { id: 2, name: "Sarah Lee", email: "sarah@mail.com", city: "Bandung" },
];

export async function PUT(request, { params }) {
  const { id } = params;
  const body = await request.json();

  students = students.map((s) =>
    s.id === parseInt(id) ? { ...s, ...body } : s
  );

  return Response.json({ message: "Student updated" });
}

export async function DELETE(request, { params }) {
  const { id } = params;

  students = students.filter((s) => s.id !== parseInt(id));

  return Response.json({ message: "Student deleted" });
}
