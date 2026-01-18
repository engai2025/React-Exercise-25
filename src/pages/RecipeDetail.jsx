import { Link, useParams } from 'react-router-dom'

const recipeById = {
  'classic-chocolate-cake': {
    title: 'Sample Recipe',
    ingredients: ['2 cup flour', '1 cup sugar', '3 eggs', '1 cup milk'],
    instructions: [
      'Mix dry ingredients',
      'Add wet ingredients',
      'Bake at 350°F for 25 minutes',
    ],
  },
  'spaghetti-carbonara': {
    title: 'Spaghetti Carbonara',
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
  'greek-salad': {
    title: 'Greek Salad',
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
  'breakfast-smoothie-bowl': {
    title: 'Breakfast Smoothie Bowl',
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
}

export default function RecipeDetail() {
  const { recipeId } = useParams()
  const recipe = recipeById[recipeId]

  if (!recipe) {
    return (
      <section className="rounded-2xl bg-white p-8 shadow-sm">
        <p className="text-sm text-slate-500">Recipe not found.</p>
        <Link
          to="/recipes"
          className="mt-4 inline-flex text-xs font-semibold text-rose-500 hover:text-rose-600"
        >
          &#8592; Back to Recipes
        </Link>
      </section>
    )
  }

  return (
    <section className="rounded-2xl bg-white p-8 shadow-sm">
      <Link
        to="/recipes"
        className="text-xs font-semibold text-rose-500 hover:text-rose-600"
      >
        &#8592; Back to Recipes
      </Link>
      <h1 className="mt-3 text-lg font-semibold text-slate-900">
        {recipe.title}
      </h1>
      <div className="mt-5 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Ingredients</h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Instructions</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-500">
            {recipe.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
