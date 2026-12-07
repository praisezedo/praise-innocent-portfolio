export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-dim md:flex-row md:items-center md:px-12">
        <p>© 2026 Praise Innocent</p>

        <p>Built with Next.js, Tailwind CSS and Framer Motion.</p>

        <a href="#top" className="transition-colors hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
