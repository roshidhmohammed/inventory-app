const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#FAF9FF]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 text-center text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left lg:px-8">
        <p>Inventory management</p>
        <p>&copy; {currentYear} Inventory</p>
      </div>
    </footer>
  )
}

export default Footer
