import { Link, useSearchParams } from 'react-router-dom'

const recipes = [
  {
    id: 'classic-chocolate-cake',
    title: 'Classic Chocolate Cake',
    description: 'Rich and moist chocolate cake perfect for any occasion',
    tag: 'desserts',
    ingredients: ['2 cup flour', '1 cup sugar', '3 eggs', '1 cup milk'],
    instructions: [
      'Mix dry ingredients',
      'Add wet ingredients',
      'Bake at 350°F for 25 minutes',
    ],
  },
  {
    id: 'spaghetti-carbonara',
    title: 'Spaghetti Carbonara',
    description: 'Traditional Italian pasta with creamy egg sauce',
    tag: 'dinner',
    ingredients: [
      '200g spaghetti',
      '2 eggs',
      '1/2 cup grated parmesan',
      '4 oz pancetta',
    ],
    instructions: [
      'Cook spaghetti until al dente',
      'Crisp pancetta in a pan',
      'Whisk eggs and parmesan together',
      'Toss pasta with pancetta and egg mixture',
    ],
  },
  {
    id: 'greek-salad',
    title: 'Greek Salad',
    description: 'Fresh Mediterranean salad with feta cheese',
    tag: 'lunch',
    ingredients: [
      '2 cups chopped romaine',
      '1/2 cup cherry tomatoes',
      '1/4 cup sliced cucumber',
      '2 tbsp feta cheese',
    ],
    instructions: [
      'Chop vegetables',
      'Toss with feta',
      'Drizzle with olive oil',
      'Season with salt and pepper',
    ],
  },
  {
    id: 'breakfast-smoothie-bowl',
    title: 'Breakfast Smoothie Bowl',
    description: 'Healthy and colorful breakfast bowl',
    tag: 'breakfast',
    ingredients: [
      '1 frozen banana',
      '1/2 cup berries',
      '1/2 cup milk',
      'Granola for topping',
    ],
    instructions: [
      'Blend banana, berries, and milk',
      'Pour into a bowl',
      'Top with granola',
      'Serve immediately',
    ],
  },
]

export default function Recipes() {
  const [searchParams] = useSearchParams()
  const activeCategory = searchParams.get('category')
  const filteredRecipes = activeCategory
    ? recipes.filter((recipe) => recipe.tag === activeCategory)
    : recipes

  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">All Recipes</h1>
      {activeCategory ? (
        <p className="mt-2 text-xs text-slate-500">
          Showing {activeCategory} recipes
        </p>
      ) : null}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRecipes.map((recipe) => (
          <article
            key={recipe.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
          >
            <h2 className="text-sm font-semibold text-slate-900">
              {recipe.title}
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {recipe.description}
            </p>
            <Link
              to={`/recipes/${recipe.id}`}
              className="mt-4 inline-flex rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-rose-600 transition hover:bg-rose-200"
            >
              {recipe.tag}
            </Link>
          </article>
        ))}
      </div>
      {filteredRecipes.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">No recipes found.</p>
      ) : null}
    </section>
  )
}
