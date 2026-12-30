import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-[#FAF9FF]">
      <nav
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-md text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
        >
          <span
            className="inline-flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 7.75 7.5 4.5 7.5-4.5M12 12.5V21"
              />
            </svg>
          </span>
          Inventory
        </Link>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 ${
              isActive
                ? 'bg-[#F5F3FF] text-indigo-700'
                : 'text-slate-600 hover:bg-[#F5F3FF] hover:text-slate-900'
            }`
          }
        >
          Add item
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
