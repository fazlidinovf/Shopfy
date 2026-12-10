import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Recipes = () => {
    const [recipes, setRecipes] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [notification, setNotification] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const response = await fetch(
                    'https://dummyjson.com/recipes'
                )

                const result = await response.json()

                setRecipes(result.recipes)
            } catch (error) {
                console.error('Error:', error)

                showNotification(
                    'Не удалось загрузить рецепты',
                    'warning'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchRecipes()
    }, [])

    const showNotification = (message, type = 'success') => {
        setNotification({
            message,
            type
        })

        setTimeout(() => {
            setNotification(null)
        }, 2500)
    }

    const filteredRecipes = recipes.filter((recipe) =>
        `${recipe.name} ${recipe.cuisine} ${recipe.difficulty}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <main className="recipes-page">

            <div className="navbar-container">

    <div className="brand-container">

        <Link to="/">𝓢</Link>

        <Link to="/">
            <span>
                Shopfy<span>Brand</span>
            </span>
        </Link>

    </div>

    <nav className="navbar">

        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/users">Users</Link>

        <Link to="/quotes">Quotes</Link>

    </nav>

    <div className="navbar-actions">

        <Link to="/login">Sign in</Link>

        <Link to="/cart">🛒 Cart</Link>

    </div>

</div>

{/* MOBILE NAVBAR */}
<div className="mobile-navbar">

    <div className="mobile-navbar-top">

        <Link
            to="/"
            className="mobile-logo"
            onClick={() => setMobileMenuOpen(false)}
        >

            <span>𝓢</span>

            <strong>
                Shopfy<span>Brand</span>
            </strong>

        </Link>


        <div className="mobile-navbar-actions">

            <Link
                to="/cart"
                className="mobile-cart"
            >
                🛒
            </Link>

            <button
                className="mobile-menu-button"
                onClick={() =>
                    setMobileMenuOpen(!mobileMenuOpen)
                }
            >
                {mobileMenuOpen ? '✕' : '☰'}
            </button>

        </div>

    </div>


    {mobileMenuOpen && (

        <div className="mobile-menu">

            <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
            >
                Home
            </Link>

            <Link
                to="/users"
                onClick={() => setMobileMenuOpen(false)}
            >
                Users
            </Link>

            <Link
                to="/quotes"
                onClick={() => setMobileMenuOpen(false)}
            >
                Quotes
            </Link>

            <Link
                to="/recipes"
                onClick={() => setMobileMenuOpen(false)}
            >
                Recipes
            </Link>

            <Link
                to="/login"
                className="mobile-signin"
                onClick={() => setMobileMenuOpen(false)}
            >
                Sign in →
            </Link>

        </div>

    )}

</div>

            {/* NOTIFICATION */}
            {notification && (
                <div
                    className={`recipes-notification ${
                        notification.type === 'warning'
                            ? 'warning'
                            : ''
                    }`}
                >
                    <div className="recipes-notification-icon">
                        {notification.type === 'warning'
                            ? '⚠️'
                            : '✓'}
                    </div>

                    <span>
                        {notification.message}
                    </span>
                </div>
            )}


            {/* HEADER */}
            <section className="recipes-hero">

                <div className="recipes-hero-glow"></div>

                <div className="recipes-container">

                    <div className="recipes-heading">

                        <span className="recipes-label">
                            OUR RECIPES
                        </span>

                        <h1>
                            Explore Recipes
                        </h1>

                        <p>
                            Discover delicious recipes from around the world.
                            Find your next favorite meal in one place.
                        </p>

                    </div>


                    {/* SEARCH */}
                    <div className="recipes-search">

                        <span className="recipes-search-icon">
                            🔎
                        </span>

                        <input
                            type="text"
                            placeholder="Search recipes..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="recipes-clear-search"
                            >
                                ×
                            </button>
                        )}

                    </div>

                </div>

            </section>


            {/* RECIPES */}
            <section className="recipes-section">

                <div className="recipes-container">

                    <div className="recipes-top">

                        <div>

                            <h2>
                                All Recipes
                            </h2>

                            <p>
                                {filteredRecipes.length} recipes found
                            </p>

                        </div>

                    </div>


                    {loading ? (

                        <div className="recipes-loading">

                            <div className="recipes-spinner"></div>

                            <p>
                                Loading recipes...
                            </p>

                        </div>

                    ) : filteredRecipes.length === 0 ? (

                        <div className="no-recipes">

                            <div className="no-recipes-icon">
                                🔍
                            </div>

                            <h2>
                                No recipes found
                            </h2>

                            <p>
                                Try searching for something else.
                            </p>

                        </div>

                    ) : (

                        <div className="recipes-grid">

                            {filteredRecipes.map((recipe) => (

                                <Link
                                    to={`/recipes/${recipe.id}`}
                                    className="recipe-card"
                                    key={recipe.id}
                                    onClick={() =>
                                        showNotification(
                                            `${recipe.name} opened`
                                        )
                                    }
                                >

                                    {/* IMAGE */}
                                    <div className="recipe-image">

                                        <img
                                            src={recipe.image}
                                            alt={recipe.name}
                                        />

                                        <span className="difficulty-badge">
                                            {recipe.difficulty}
                                        </span>

                                        <span className="rating-badge">
                                            ⭐ {recipe.rating}
                                        </span>

                                    </div>


                                    {/* CONTENT */}
                                    <div className="recipe-content">

                                        <span className="recipe-category">
                                            {recipe.cuisine}
                                        </span>

                                        <h3>
                                            {recipe.name}
                                        </h3>

                                        <p className="recipe-description">
                                            {recipe.mealType?.join(' • ')}
                                        </p>


                                        <div className="recipe-info">

                                            <div>

                                                <strong>
                                                    ⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                                                </strong>

                                                <span>
                                                    🍽 {recipe.servings} servings
                                                </span>

                                            </div>

                                            <span className="recipe-status">
                                                ● Available
                                            </span>

                                        </div>


                                        <span className="recipe-button">
                                            View Recipe →
                                        </span>

                                    </div>

                                </Link>

                            ))}

                        </div>

                    )}

                </div>

            </section>

        </main>
    )
}

export default Recipes