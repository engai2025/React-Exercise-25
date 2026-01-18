  ## React JS Exercise 25
  
  ***
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/React-Exercise-25)
  
  ***
  
  ## Code
  
  ### App.jsx
  
  ```jsx
  
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'

import Categories from './pages/Categories.jsx'
import Home from './pages/Home.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import Recipes from './pages/Recipes.jsx'

const navLinkBase =
  'text-sm font-medium transition-colors duration-200 hover:text-rose-500'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <header className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
            <span className="text-lg font-semibold text-rose-600">
              Recipe Book
            </span>
            <nav className="flex items-center gap-6 text-slate-500">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${navLinkBase} ${isActive ? 'text-rose-600' : ''}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/recipes"
                className={({ isActive }) =>
                  `${navLinkBase} ${isActive ? 'text-rose-600' : ''}`
                }
              >
                Recipes
              </NavLink>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `${navLinkBase} ${isActive ? 'text-rose-600' : ''}`
                }
              >
                Categories
              </NavLink>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-6 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:recipeId" element={<RecipeDetail />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
```
### Categories.jsx
  ```jsx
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

  

  ```
  ### Home.jsx
   ```jsx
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

```

### RecipeDetail.jsx
 ```jsx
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
```

### Recipes.jsx

 ```jsx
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


   ```



  
  
    
  



## Output 1
  
  ***
 
  ![Output The Code](src/assets/output-1.png)
## Output 2
  ![Output The Code](src/assets/output-2.png)
   
   ## Output 3
  ![Output The Code](src/assets/output-3.png)
 

 
   
 
  ***


 


 
 
  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  | React JS and Tailwind Css          | 0         | 0        |
  
  ***
  
  ## Task
  
  - [x] Done
  
  