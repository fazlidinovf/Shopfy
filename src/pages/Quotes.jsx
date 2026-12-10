import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Quotes = () => {
    const [quotes, setQuotes] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [notification, setNotification] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const fetchQuotes = async () => {
            try {
                const response = await fetch(
                    'https://dummyjson.com/quotes'
                )

                const result = await response.json()

                setQuotes(result.quotes)
            } catch (error) {
                console.error('Error:', error)

                showNotification(
                    'Не удалось загрузить цитаты',
                    'warning'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchQuotes()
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

    const filteredQuotes = quotes.filter((quote) =>
        `${quote.quote} ${quote.author}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <main className="quotes-page">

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
                    className={`quotes-notification ${
                        notification.type === 'warning'
                            ? 'warning'
                            : ''
                    }`}
                >
                    <div className="quotes-notification-icon">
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
            <section className="quotes-hero">

                <div className="quotes-hero-glow"></div>

                <div className="quotes-container">

                    <div className="quotes-heading">

                        <span className="quotes-label">
                            INSPIRATION
                        </span>

                        <h1>
                            Explore Quotes
                        </h1>

                        <p>
                            Discover inspiring words and powerful thoughts
                            from people around the world.
                        </p>

                    </div>


                    {/* SEARCH */}
                    <div className="quotes-search">

                        <span className="quotes-search-icon">
                            🔎
                        </span>

                        <input
                            type="text"
                            placeholder="Search quotes..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="quotes-clear-search"
                            >
                                ×
                            </button>
                        )}

                    </div>

                </div>

            </section>


            {/* QUOTES */}
            <section className="quotes-section">

                <div className="quotes-container">

                    <div className="quotes-top">

                        <div>

                            <h2>
                                All Quotes
                            </h2>

                            <p>
                                {filteredQuotes.length} quotes found
                            </p>

                        </div>

                    </div>


                    {loading ? (

                        <div className="quotes-loading">

                            <div className="quotes-spinner"></div>

                            <p>
                                Loading quotes...
                            </p>

                        </div>

                    ) : filteredQuotes.length === 0 ? (

                        <div className="no-quotes">

                            <div className="no-quotes-icon">
                                🔍
                            </div>

                            <h2>
                                No quotes found
                            </h2>

                            <p>
                                Try searching for something else.
                            </p>

                        </div>

                    ) : (

                        <div className="quotes-grid">

                            {filteredQuotes.map((quote) => (

                                <Link
                                    to={`/quotes/${quote.id}`}
                                    className="quote-card"
                                    key={quote.id}
                                    onClick={() =>
                                        showNotification(
                                            `${quote.author}'s quote opened`
                                        )
                                    }
                                >

                                    {/* QUOTE ICON */}
                                    <div className="quote-icon">
                                        “
                                    </div>


                                    {/* CONTENT */}
                                    <div className="quote-content">

                                        <span className="quote-category">
                                            INSPIRATION
                                        </span>

                                        <h3>
                                            {quote.quote}
                                        </h3>


                                        <div className="quote-info">

                                            <div>

                                                <strong>
                                                    {quote.author}
                                                </strong>

                                                <span>
                                                    Author
                                                </span>

                                            </div>

                                            <span className="quote-status">
                                                ● Quote
                                            </span>

                                        </div>


                                        <span className="quote-button">
                                            View Quote →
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

export default Quotes