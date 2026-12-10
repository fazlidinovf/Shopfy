import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Cart = () => {

    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('cart')) || []
        } catch {
            return []
        }
    })

    const [notification, setNotification] = useState(false)

    const updateCart = (newCart) => {
        setCart(newCart)

        localStorage.setItem(
            'cart',
            JSON.stringify(newCart)
        )
    }

    const increaseQuantity = (id) => {

        const newCart = cart.map((product) => {

            if (product.id === id) {

                return {
                    ...product,
                    quantity: (product.quantity || 1) + 1
                }

            }

            return product
        })

        updateCart(newCart)
    }

    const decreaseQuantity = (id) => {

        const newCart = cart
            .map((product) => {

                if (product.id === id) {

                    return {
                        ...product,
                        quantity:
                            (product.quantity || 1) - 1
                    }

                }

                return product

            })
            .filter(
                (product) =>
                    (product.quantity || 1) > 0
            )

        updateCart(newCart)
    }

    const removeFromCart = (id) => {

        const newCart = cart.filter(
            (product) => product.id !== id
        )

        updateCart(newCart)

        setNotification(true)

        setTimeout(() => {
            setNotification(false)
        }, 2000)
    }

    const clearCart = () => {
        updateCart([])
    }

    const totalItems = cart.reduce(
        (total, product) =>
            total + (product.quantity || 1),
        0
    )

    const subtotal = cart.reduce(
        (total, product) =>
            total +
            product.price *
                (product.quantity || 1),
        0
    )

    const delivery = subtotal > 0 ? 5 : 0

    const total = subtotal + delivery

    return (

        <main className="cart-page">

            {/* ================= NAVBAR ================= */}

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

                    <Link to="/products">
                        Products
                    </Link>

                    <Link to="/users">
                        Users
                    </Link>

                    <Link to="/quotes">
                        Quotes
                    </Link>

                    <Link to="/recipes">
                        Recipes
                    </Link>

                </nav>

                <div className="navbar-actions">

                    <Link to="/login">
                        Sign in
                    </Link>

                    <Link to="/cart">
                        🛒 Cart
                    </Link>

                </div>

            </div>


            {/* ================= NOTIFICATION ================= */}

            {notification && (

                <div className="cart-notification">

                    ✓ Product removed from cart

                </div>

            )}


            {/* ================= HEADER ================= */}

            <section className="cart-header">

                <div className="cart-container">

                    <span className="cart-label">
                        YOUR SHOPPING BAG
                    </span>

                    <div className="cart-title-row">

                        <div>

                            <h1>
                                Shopping Cart
                            </h1>

                            <p>

                                {totalItems}{' '}

                                {totalItems === 1
                                    ? 'item'
                                    : 'items'
                                }

                                {' '}in your cart

                            </p>

                        </div>


                        {cart.length > 0 && (

                            <button
                                onClick={clearCart}
                                className="clear-cart"
                            >
                                Clear Cart
                            </button>

                        )}

                    </div>

                </div>

            </section>


            {/* ================= EMPTY CART ================= */}

            {cart.length === 0 ? (

                <section className="empty-cart">

                    <div className="empty-cart-icon">
                        🛒
                    </div>

                    <h2>
                        Your cart is empty
                    </h2>

                    <p>
                        You haven't added anything
                        to your cart yet.
                        Let's find something
                        you'll love.
                    </p>

                    <Link
                        to="/products"
                        className="shopping-button"
                    >
                        Start Shopping →
                    </Link>

                </section>

            ) : (

                /* ================= CART ================= */

                <section className="cart-section">

                    <div className="cart-container">

                        <div className="cart-layout">


                            {/* ================= ITEMS ================= */}

                            <div className="cart-items">

                                {cart.map((product) => (

                                    <article
                                        className="cart-item"
                                        key={product.id}
                                    >


                                        {/* IMAGE */}

                                        <div className="cart-product-image">

                                            <img
                                                src={product.img}
                                                alt={product.title}
                                            />

                                        </div>


                                        {/* CONTENT */}

                                        <div className="cart-product-content">


                                            <div className="cart-product-header">

                                                <div>

                                                    <span>
                                                        PRODUCT
                                                    </span>

                                                    <h2>
                                                        {product.title}
                                                    </h2>

                                                </div>


                                                <button
                                                    onClick={() =>
                                                        removeFromCart(
                                                            product.id
                                                        )
                                                    }
                                                    className="remove-button"
                                                    title="Remove"
                                                >
                                                    ×
                                                </button>

                                            </div>


                                            <p className="cart-description">

                                                {product.description}

                                            </p>


                                            <div className="cart-item-bottom">


                                                {/* QUANTITY */}

                                                <div className="quantity">

                                                    <button
                                                        onClick={() =>
                                                            decreaseQuantity(
                                                                product.id
                                                            )
                                                        }
                                                    >
                                                        −
                                                    </button>

                                                    <span>
                                                        {product.quantity || 1}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            increaseQuantity(
                                                                product.id
                                                            )
                                                        }
                                                    >
                                                        +
                                                    </button>

                                                </div>


                                                {/* PRICE */}

                                                <div className="cart-price">

                                                    <strong>

                                                        $

                                                        {(
                                                            product.price *
                                                            (product.quantity || 1)
                                                        ).toFixed(2)}

                                                    </strong>


                                                    {(product.quantity || 1) > 1 && (

                                                        <span>

                                                            $
                                                            {product.price}
                                                            {' '}each

                                                        </span>

                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                    </article>

                                ))}

                            </div>


                            {/* ================= SUMMARY ================= */}

                            <aside className="order-summary">

                                <h2>
                                    Order Summary
                                </h2>


                                <div className="summary-lines">

                                    <div>

                                        <span>
                                            Products
                                        </span>

                                        <strong>
                                            ${subtotal.toFixed(2)}
                                        </strong>

                                    </div>


                                    <div>

                                        <span>
                                            Delivery
                                        </span>

                                        <strong>
                                            ${delivery.toFixed(2)}
                                        </strong>

                                    </div>

                                </div>


                                <div className="summary-total">

                                    <span>
                                        Total
                                    </span>

                                    <strong>
                                        ${total.toFixed(2)}
                                    </strong>

                                </div>


                                <button
                                    className="checkout-button"
                                    onClick={() =>
                                        alert(
                                            '🎉 Order placed successfully!'
                                        )
                                    }
                                >

                                    Checkout

                                    <span>
                                        →
                                    </span>

                                </button>


                                <div className="secure-payment">

                                    <span>
                                        🔒
                                    </span>

                                    <div>

                                        <strong>
                                            Secure checkout
                                        </strong>

                                        <p>
                                            Your payment information
                                            is protected.
                                        </p>

                                    </div>

                                </div>

                            </aside>

                        </div>

                    </div>

                </section>

            )}

        </main>
    )
}

export default Cart