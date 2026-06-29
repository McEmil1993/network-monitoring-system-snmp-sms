export function Footer() {
  return (
    <footer className="shrink-0 border-t border-[color:var(--color-line)] bg-[#f3f6f9] px-4 py-5 sm:px-6">
      <div className="flex flex-col gap-2 text-sm text-[color:var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>Development of a Network Monitoring System Using SNMP with SMS Alert Notification.</p>
        <p>Frontend served by Vite build, backend API served from Node + Express.</p>
      </div>
    </footer>
  )
}
