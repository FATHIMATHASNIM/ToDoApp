export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem' }}>
      <nav>
        <a href="/dashboard" style={{ marginRight: '1rem' }}>Dashboard</a>
        <a href="/dashboard/add-task">Add Task</a>
      </nav>
      <main>{children}</main>
    </div>
  );
}
