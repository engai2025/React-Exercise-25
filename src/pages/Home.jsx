import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-semibold text-slate-900">
        Welcome to Recipe Book
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        Discover delicious recipes and start cooking today!
      </p>
      <div className="mt-10 grid w-full max-w-3xl gap-6 sm:grid-cols-2">
        <Link
          to="/recipes"
          className="rounded-xl bg-rose-600 px-6 py-5 text-white shadow-md transition hover:bg-rose-500"
        >
          <p className="text-sm font-semibold">Browse Recipes</p>
          <p className="mt-2 text-xs text-rose-100">
            Explore our collection of delicious recipes
          </p>
        </Link>
        <div className="rounded-xl bg-rose-600 px-6 py-5 text-white shadow-md">
          <p className="text-sm font-semibold">Recipe Categories</p>
          <p className="mt-2 text-xs text-rose-100">
            Find recipes by category
          </p>
        </div>
      </div>
    </section>
  )
}
