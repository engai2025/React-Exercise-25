import { Link } from 'react-router-dom'

const categories = [
  { name: 'Breakfast', description: 'Start your day right', slug: 'breakfast' },
  { name: 'Lunch', description: 'Midday favorites', slug: 'lunch' },
  { name: 'Dinner', description: 'Evening meals', slug: 'dinner' },
  { name: 'Desserts', description: 'Sweet treats', slug: 'desserts' },
]

export default function Categories() {
  return (
    <section className="rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="text-lg font-semibold text-slate-900">Categories</h1>
      <div className="mt-4 space-y-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/recipes?category=${category.slug}`}
            className="block text-left"
          >
            <p className="text-sm font-semibold text-slate-900 transition hover:text-rose-600 hover:underline">
              {category.name}
            </p>
            <p className="text-xs text-slate-500">{category.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
