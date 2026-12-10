import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Users = () => {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [notification, setNotification] = useState(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(
                    'https://dummyjson.com/users'
                )

                const result = await response.json()

                setUsers(result.users)
            } catch (error) {
                console.error('Error:', error)

                showNotification(
                    'Не удалось загрузить пользователей',
                    'warning'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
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

    const filteredUsers = users.filter((user) =>
        `${user.firstName} ${user.lastName} ${user.username}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <main className="users-page">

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
                    className={`users-notification ${
                        notification.type === 'warning'
                            ? 'warning'
                            : ''
                    }`}
                >
                    <div className="users-notification-icon">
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
            <section className="users-hero">

                <div className="users-hero-glow"></div>

                <div className="users-container">

                    <div className="users-heading">

                        <span className="users-label">
                            OUR COMMUNITY
                        </span>

                        <h1>
                            Explore Users
                        </h1>

                        <p>
                            Discover people from around the world.
                            Explore quality profiles in one place.
                        </p>

                    </div>


                    {/* SEARCH */}
                    <div className="users-search">

                        <span className="users-search-icon">
                            🔎
                        </span>

                        <input
                            type="text"
                            placeholder="Search users..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="users-clear-search"
                            >
                                ×
                            </button>
                        )}

                    </div>

                </div>

            </section>


            {/* USERS */}
            <section className="users-section">

                <div className="users-container">

                    <div className="users-top">

                        <div>

                            <h2>
                                All Users
                            </h2>

                            <p>
                                {filteredUsers.length} users found
                            </p>

                        </div>

                    </div>


                    {loading ? (

                        <div className="users-loading">

                            <div className="users-spinner"></div>

                            <p>
                                Loading users...
                            </p>

                        </div>

                    ) : filteredUsers.length === 0 ? (

                        <div className="no-users">

                            <div className="no-users-icon">
                                🔍
                            </div>

                            <h2>
                                No users found
                            </h2>

                            <p>
                                Try searching for something else.
                            </p>

                        </div>

                    ) : (

                        <div className="users-grid">

                            {filteredUsers.map((user) => (

                                <Link
                                    to={`/users/${user.id}`}
                                    className="user-card"
                                    key={user.id}
                                    onClick={() =>
                                        showNotification(
                                            `${user.firstName} ${user.lastName} profile opened`
                                        )
                                    }
                                >

                                    {/* IMAGE */}
                                    <div className="user-image">

                                        <img
                                            src={user.image}
                                            alt={`${user.firstName} ${user.lastName}`}
                                        />

                                        <span className="user-badge">
                                            {user.gender}
                                        </span>

                                    </div>


                                    {/* CONTENT */}
                                    <div className="user-content">

                                        <span className="user-category">
                                            {user.username}
                                        </span>

                                        <h3>
                                            {user.firstName} {user.lastName}
                                        </h3>

                                        <p className="user-description">
                                            {user.email}
                                        </p>


                                        <div className="user-info">

                                            <div>

                                                <strong>
                                                    {user.age} years
                                                </strong>

                                                <span>
                                                    {user.address.city}
                                                </span>

                                            </div>

                                            <span className="user-status">
                                                ● Active
                                            </span>

                                        </div>


                                        <span className="user-button">
                                            View Profile →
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

export default Users