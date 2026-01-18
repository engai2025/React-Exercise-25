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
 