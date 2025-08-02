let tasks: any[] = [
  { id: 1, title: "Learn Next.js" },
];

export async function GET() {
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const { title } = await req.json();
  const newTask = { id: Date.now(), title };
  tasks.push(newTask);
  return Response.json({ success: true });
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = Number(url.searchParams.get('id'));
  tasks = tasks.filter((task) => task.id !== id);
  return Response.json({ success: true });
}

export async function PUT(req: Request) {
  const { id, title } = await req.json();
  tasks = tasks.map((task) => (task.id === id ? { ...task, title } : task));
  return Response.json({ success: true });
}