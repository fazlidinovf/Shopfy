import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
    const [products, setProducts] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [notification, setNotification] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    'https://dummyjson.com/products'
                )

                const result = await response.json()

                setProducts(result.products)
            } catch (error) {
                console.error('Error:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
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

    const addToCart = (product) => {
        const cart =
            JSON.parse(localStorage.getItem('cart')) || []

        const exists = cart.some(
            (item) => item.id === product.id
        )

        if (exists) {
            showNotification(
                'Этот товар уже находится в корзине',
                'warning'
            )

            return
        }

        const newProduct = {
            id: product.id,
            img: product.thumbnail,
            title: product.title,
            description: product.description,
            price: product.price,
            quantity: 1
        }

        const updatedCart = [...cart, newProduct]

        localStorage.setItem(
            'cart',
            JSON.stringify(updatedCart)
        )

        showNotification(
            `${product.title} добавлен в корзину`
        )
    }

    const filteredProducts = products.filter((product) =>
        product.title
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <main className="products-page">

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

        <Link to="/users">Users</Link>

        <Link to="/quotes">Quotes</Link>

        <Link to="/recipes">Recipes</Link>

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
                    className={`product-notification ${
                        notification.type === 'warning'
                            ? 'warning'
                            : ''
                    }`}
                >
                    <div className="notification-icon">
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
            <section className="products-hero">

                <div className="products-hero-glow"></div>

                <div className="products-container">

                    <div className="products-heading">

                        <span className="products-label">
                            OUR COLLECTION
                        </span>

                        <h1>
                            Explore Products
                        </h1>

                        <p>
                            Find everything you need in one place.
                            Discover quality products at great prices.
                        </p>

                    </div>

                    {/* SEARCH */}
                    <div className="search-box">

                        <span className="search-icon">
                            🔎
                        </span>

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="clear-search"
                            >
                                ×
                            </button>
                        )}

                    </div>

                </div>

            </section>


            {/* PRODUCTS */}
            <section className="products-section">

                <div className="products-container">

                    <div className="products-top">

                        <div>
                            <h2>
                                All Products
                            </h2>

                            <p>
                                {filteredProducts.length} products found
                            </p>
                        </div>

                    </div>


                    {loading ? (

                        <div className="products-loading">

                            <div className="spinner"></div>

                            <p>
                                Loading products...
                            </p>

                        </div>

                    ) : filteredProducts.length === 0 ? (

                        <div className="no-products">

                            <div className="no-products-icon">
                                🔍
                            </div>

                            <h2>
                                No products found
                            </h2>

                            <p>
                                Try searching for something else.
                            </p>

                        </div>

                    ) : (

                        <div className="products-grid">

                            {filteredProducts.map((product) => (

                                <Link
                                to={`/products/${product.id}`}
                                    className="product-card"
                                    key={product.id}
                                >

                                    {/* IMAGE */}
                                    <div className="product-image">

                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                        />

                                        <span className="discount-badge">
                                            -{Math.round(
                                                product.discountPercentage
                                            )}%
                                        </span>

                                        <span className="rating-badge">
                                            ⭐ {product.rating}
                                        </span>

                                    </div>


                                    {/* CONTENT */}
                                    <div className="product-content">

                                        <span className="product-category">
                                            {product.category}
                                        </span>

                                        <h3>
                                            {product.title}
                                        </h3>

                                        <p className="product-description">
                                            {product.description}
                                        </p>


                                        <div className="product-info">

                                            <div>
                                                <strong>
                                                    ${product.price}
                                                </strong>

                                                <span>
                                                    {product.stock} in stock
                                                </span>
                                            </div>

                                            <span className="stock-status">
                                                ● In stock
                                            </span>

                                        </div>


                                        <button
                                            className="add-cart-button"
                                            onClick={() =>
                                                addToCart(product)
                                            }
                                        >
                                            <span>🛒</span>
                                            Add To Cart
                                        </button>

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

export default Products
