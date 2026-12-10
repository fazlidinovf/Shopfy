import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'

import image1 from "./assets/1.png"
import image2 from "./assets/2.png"
import image3 from "./assets/3.png"
import image4 from "./assets/4.png"
import image5 from "./assets/5.png"
import image6 from "./assets/6.png"
import image7 from "./assets/7.png"
import image8 from "./assets/8.png"
import image9 from "./assets/9.png"
import image10 from "./assets/10.png"
import image11 from "./assets/11.png"
import image12 from "./assets/12.png"
import image13 from "./assets/13.png"
import image14 from "./assets/14.png"
import image15 from "./assets/15.png"
import image16 from "./assets/16.png"
import image17 from "./assets/17.png"
import image18 from "./assets/18.png"
import image19 from "./assets/19.png" 
import image20 from "./assets/20.png"
import image21 from "./assets/21.png"
import image22 from "./assets/22.png"
import image23 from "./assets/23.png"
import image24 from "./assets/24.png"
import image25 from "./assets/25.png"
import image26 from "./assets/26.png"
import image27 from "./assets/27.png"
import image28 from "./assets/28.png"
import image29 from "./assets/29.png"
import image30 from "./assets/30.png"
import image31 from "./assets/31.png"
import image32 from "./assets/32.png" 

const App = () => {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const trackRef = useRef(null)

const getStep = () => {
  const track = trackRef.current
  const card = track?.children[0]
  if (!track || !card) return 0
  const gap = parseFloat(getComputedStyle(track).columnGap) || 18
  return card.offsetWidth + gap
}

const handleNext = () => {
  const track = trackRef.current
  if (!track) return
  const step = getStep()
  const maxScroll = track.scrollWidth - track.clientWidth

  if (track.scrollLeft + step >= maxScroll - 5) {
    track.scrollTo({ left: 0, behavior: 'smooth' })
  } else {
    track.scrollBy({ left: step, behavior: 'smooth' })
  }
}

const handlePrev = () => {
  const track = trackRef.current
  if (!track) return
  const step = getStep()

  if (track.scrollLeft - step <= 5) {
    const maxScroll = track.scrollWidth - track.clientWidth
    track.scrollTo({ left: maxScroll, behavior: 'smooth' })
  } else {
    track.scrollBy({ left: -step, behavior: 'smooth' })
  }
}

  return (
    <>
    <div>

      <div className='parent-container'>

        <div className='navbar-container'>

          <div className='brand-container'>

          <Link to="/">𝓢</Link>

          <Link to="/"><span>Shopfy<span>Brand</span></span></Link>

          </div>
          
        <nav className='navbar'>

          <Link to="/products">Products</Link>

          <Link to="/users">Users</Link>

          <Link to="/quotes">Quotes</Link>

          <Link to="/recipes">Recipes</Link>

        </nav>

        <div className='search-container'>

          <input type="text" placeholder='Search...'/>

          <span>🔍</span>

        </div>

        <div className='navbar-actions'>

          <Link to="/login">Sign in</Link>

          <Link to="/cart">🛒 Cart</Link>
          
        </div>

        </div>

         <div className='mobile-navbar'>

    <div className='mobile-navbar-top'>

      <Link
        to="/"
        className='mobile-logo'
        onClick={() => setMobileMenuOpen(false)}
      >

        <span>𝓢</span>

        <strong>
          Shopfy<span>Brand</span>
        </strong>

      </Link>


      <div className='mobile-navbar-actions'>

        <Link
          to="/products"
          className='mobile-search'
        >
          🔍
        </Link>

        <Link
          to="/cart"
          className='mobile-cart'
        >
          🛒
        </Link>

        <button
          className='mobile-menu-button'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

      </div>

    </div>


    {mobileMenuOpen && (

      <div className='mobile-menu'>

        <Link
          to="/products"
          onClick={() => setMobileMenuOpen(false)}
        >
          Products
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
          className='mobile-signin'
          onClick={() => setMobileMenuOpen(false)}
        >
          Sign in →
        </Link>

      </div>

    )}

  </div>

        <section className='hero-section'>

          <div className='hero-container'>

            <div className='image'>

              <img src={image27} alt="" />

            </div>

            <div className='hero-product-image'>

              <img src={image1} alt="Nike Air Max 270" />

            </div>

            <div className='hero-product-content'>

              <div className='hero-category'>

                <p>Premium Sneakers</p>

              </div>

              <div className='hero-title'>

                <h1>Nike Air Max 270</h1>

              </div>
              
              <div className='hero-description'>

                <p>Comfort meets style. The perfect blend <br />
                  of innovation and everyday fashion.
                </p>

              </div>

              <div className='hero-price'>

                <strong>
                  $225
                </strong>
                
                <s>
                  $300
                </s>

              </div>

              <div className='hero-buttons'>

                <Link to="/products">𝒮𝒽𝑜𝓅 𝒩𝑜𝓌 →</Link>

                <Link to="/login">𝒮𝒾𝑔𝓃 𝐼𝓃 ↗</Link>

              </div>

              <div className='benefits-container'>

                <div className='benefits-list'>

                  <div className='benefit-icon'>

                    <p>🚚</p>

                  </div>

                  <div className='benefit-text'>

                    <strong>Free Shipping</strong>

                    <p>On orders over $50</p>

                  </div>

                  <div className='benefit-icon'>
                    
                    <p>🔄</p>

                  </div>

                  <div className='benefit-text'>

                    <strong>Easy returns</strong>

                    <p>30 days policy</p>

                  </div>

                  <div className='benefit-icon'>
                    
                    <p>🛡️</p>

                  </div>

                  <div className='benefit-text'>

                    <strong>Sucure Payment</strong>

                    <p>100% safe</p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        <div className='content1'>
          
          <div className='summer-card'>

            <div className='summer-image'>

              <img src={image2} alt="" />

            </div>

            <div className='summer-content'>

              <div className='summer-heading'>

                <div className='summer-title'>

              <h1>Summer <br />
                Arrival of <br />
                Outlift
              </h1>

              </div>

              <div className='summer-discount'>

                <h1>50%</h1>

                <p>OFF</p>

              </div>

              </div>

              <div className='summer-description'>

                <p>Discover quality fashion that reflects your <br />
                  style and makes everyday enjoyable.
                </p>

                <div className='summer-button'>

                  <Link to="/products">Explore Products →</Link>

                </div>

              </div>

            </div>

          </div>

          <div className='featured-image-card'>

            <div className='promo-image'>

              <img src={image3} alt="" />

            </div>

            <div className='promo-title'>

              <h2>
                New <br />
                Backapck <br />
                Collection
              </h2>

            </div>

          </div>

          <div className='promo-card sunglasses-card'>

            <div className='promo-image'>

              <img src={image4} alt="" />

            </div>

            <div className='promo-title'>

              <h2>Trendy <br />
                Sunglass
              </h2>

            </div>

            </div>
            
            <div className='promo-card shoes-card'>

              <div className='promo-image'>

                <img src={image1} alt="" />

              </div>

              <div className='promo-title'>

                <h2>Popular <br />
                  Shoes
                </h2>

              </div>

            </div>

            
        </div>

        <div className='content2'>

          <div className='collection-banner'>

            <div className='collection-image'>

              <img src={image26} alt="" />

            </div>

            <div className='collection-content'>

              <div className='collection-label'>

                <p>New collection</p>

                </div>

                <div className='collection-title'>

                  <h1>New Collection</h1>
                  
                </div>

                <div className='collection-description'>

                  <p>Discover the latest trends and timeless pieces.</p>
                  <p>Upgrade your style with our new collection.</p>

                </div>

                <div className='collection-button'>

                  <Link to='/products'>Shop Now!</Link>

                </div>

            </div>

          </div>

          <div className='categories-section'>
            
          <div className='categories-heading'>

            <h1>Browse by categories</h1>

          </div>

          <div className='category-card category-sneakers'>

            <div className='category-image'>
              
              <img src={image1} alt="" />

            </div>

            <div className='category-info'>

              <p>Sneakers <span>$225</span></p>

            </div>
            
          </div>

          <div className='category-card category-backpack'>

            <div className='category-image'>
              
              <img src={image5} alt="" />

            </div>

            <div className='category-info'>

              <p>Bags <span>$125</span></p>

            </div>
            
          </div>

          <div className='category-card category-tote-bag'>

            <div className='category-image'>
              
              <img src={image6} alt="" />

            </div>

            <div className='category-info'>

              <p>Bags <span>$125</span></p>

            </div>
            
          </div>

          <div className='category-card category-tshirt'>

            <div className='category-image'>
              
              <img src={image7} alt="" />

            </div>

            <div className='category-info'>

              <p>T-Shirt <span>$125</span></p>

            </div>
            
          </div>

          <div className='category-card category-airpods'>

            <div className='category-image'>
              
              <img src={image8} alt="" />

            </div>

            <div className='category-info'>

              <p>Smart AirPods <span>$125</span></p>

            </div>
            
          </div>

          <div className='category-card category-mats'>

            <div className='category-image'>
              
              <img src={image9} alt="" />

            </div>

            <div className='category-info'>

              <p>Mats <span>$25</span></p>

            </div>
            
          </div>

          <div className='category-card category-jacket'>

            <div className='category-image'>
              
              <img src={image10} alt="" />

            </div>

            <div className='category-info'>

              <p>Jackets <span>$199</span></p>

            </div>
            
          </div>

          <div className='category-card category-adidas'>

            <div className='category-image'>
              
              <img src={image1} alt="" />

            </div>

            <div className='category-info'>

              <p>Sneakers <span>$129</span></p>

            </div>
            
          </div>

          <div className='category-card category-basic-tshirt'>

            <div className='category-image'>
              
              <img src={image11} alt="" />

            </div>

            <div className='category-info'>

              <p>T-Shirt <span>$49</span></p>

            </div>
            
          </div>

          <div className='category-card category-nike-bag'>

            <div className='category-image'>
              
              <img src={image12} alt="" />

            </div>

            <div className='category-info'>

              <p>Bags <span>$89</span></p>

            </div>
            
          </div>

          <div className='category-card category-glasses'>

            <div className='category-image'>
              
              <img src={image13} alt="" />

            </div>

            <div className='category-info'>

              <p>Accessories <span>$149</span></p>

            </div>
            
          </div>

          <div className='category-card category-oversize'>

            <div className='category-image'>
              
              <img src={image14} alt="" />

            </div>

            <div className='category-info'>

              <p>Jackets <span>$119</span></p>

            </div>
            
          </div>

          <div className='category-card category-airpods-2'>

            <div className='category-image'>
              
              <img src={image15} alt="" />

            </div>

            <div className='category-info'>

              <p>Air Pods <span>$199</span></p>

            </div>
            
          </div>

          <div className='category-card category-denim'>

            <div className='category-image'>
              
              <img src={image16} alt="" />

            </div>

            <div className='category-info'>

              <p>Jackets <span>$89</span></p>

            </div>
            
          </div>

          <div className='category-card category-air-force'>

            <div className='category-image'>
              
              <img src={image1} alt="" />

            </div>

            <div className='category-info'>

              <p>Sneakers <span>$129</span></p>

            </div>
            
          </div>

          <div className='category-card category-oversize'>

            <div className='category-image'>
              
              <img src={image14} alt="" />

            </div>

            <div className='category-info'>

              <p>Jackets <span>$119</span></p>

            </div>
            
          </div>

          <div className='category-card category-tshirt'>

            <div className='category-image'>
              
              <img src={image7} alt="" />

            </div>

            <div className='category-info'>

              <p>T-Shirt <span>$125</span></p>

            </div>
            
          </div>

          <div className='category-card category-airpods'>

            <div className='category-image'>
              
              <img src={image8} alt="" />

            </div>

            <div className='category-info'>

              <p>Smart AirPods <span>$125</span></p>

            </div>
            
          </div>

          </div>

          <div className='discount-banner'>

            <div className='discount-content'>

              <div className='discount-label'>

                <p>Fashion & Trends</p>

              </div>

              <div className='discount-title'>

                <h1>Get 20% Off on Your First Order</h1>

              </div>

              <div className='discount-description'>

                <p>Join our newsletter and be the first to know about new arrivals,
                  exlusive offers and more.
                </p>

              </div>

              <div className='discount-button'>

                <Link to="/login">✉️ Subscribe Now →</Link>

              </div>

            </div>
            
          </div>

        </div>

        <section className='carousel-section'>

            <div className='carousel-header'>

            <div className='carousel-title-block'>
              
              <p> <strong> Featured Products </strong></p>

            </div>

            <div className='carousel-main-title'>

              <h1> <strong> Shop the Latest </strong></h1>

            </div>

            <div className='carousel-description'>
              
              <p> <strong> Discover our most popular products, handpicked for you. </strong> </p>

            </div>

            </div>

            <div className='carousel-wrapper'>

              <button className='carousel-prev' onClick={handlePrev}>
                ←
              </button>

              <div className='carousel-track' ref={trackRef}>

                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image1} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Sneakers</p>

                    <h3>Nike Air Max 270</h3>

                    <strong>$225</strong>

                  </div>

                </div>


                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image5} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Bags</p>

                    <h3>Nike Backpack</h3>

                    <strong>$89</strong>

                  </div>

                </div>


                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image6} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Bags</p>

                    <h3>Women's Tote Bag</h3>

                    <strong>$125</strong>

                  </div>

                </div>


                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image7} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Tops</p>

                    <h3>Women's Crop T-Shirt</h3>

                    <strong>$125</strong>

                  </div>

                </div>


                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image10} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Jackets</p>

                    <h3>Nike Windrunner Jacket</h3>
                    
                    <strong>$199</strong>

                  </div>

                </div>


                <div className='carousel-card'>

                  <div className='carousel-image'>

                    <img src={image13} alt="" />

                  </div>

                  <div className='carousel-info'>

                    <p>Accessories</p>

                    <h3>Ray-Ban Wayferer</h3>

                    <strong>$149</strong>

                  </div>

                </div>

              </div>

              <button className='carousel-next' onClick={handleNext}>
                →
              </button>
              
            </div>

            <div className='carousel-dots'>

              <span className='active'></span>

              <span></span>

              <span></span>

              <span></span>
              
            </div>

        </section>

        <section className='why-shopfy-section'>

          <div className='why-shopfy-container'>

            <div className='why-shopfy-image'>

              <img src={image25} alt="" />
              
            </div>

            <div className='why-shopfy-label'>

              <h3>
                <strong>Why ShopfyBrand?</strong>
              </h3>
              
            </div>

            <div className='why-shopfy-title'>

              <h1>
                <strong>
                  Why Shopfy <span>Brand?</span>
                </strong>
              </h1>

            </div>

            <div className='why-shopfy-description'>

              <p>
                <strong>
                  We bring modern style and everyday comfort <br />
                  together in one prace.
                </strong>
              </p>

            </div>

            <div className='why-shopfy-benefit quality-benefit'>

              <div className='benefit-icon'>
                <h1>💎</h1>
              </div>

              <div className='benefit-title'>
                <p>
                  Quality <br />
                  products
                </p>
              </div>

              <div className='benefit-description'>
                <p>
                  Premium quality, <br />
                  trusted by many.
                </p>
              </div>

            </div>


            <div className='why-shopfy-benefit delivery-benefit'>

              <div className='benefit-icon'>
                <h1>🚚</h1>
              </div>

              <div className='benefit-title'>
                <p>
                  Fast <br />
                  delivery
                </p>
              </div>

              <div className='benefit-description'>
                <p>
                  Get your orders <br />
                  quickly and safery.
                </p>
              </div>

            </div>


            <div className='why-shopfy-benefit returns-benefit'>

              <div className='benefit-icon'>
                <h1>🔄</h1>
              </div>

              <div className='benefit-title'>
                <p>
                  Easy <br />
                  returns
                </p>
              </div>

              <div className='benefit-description'>
                <p>
                  30 days <br />
                  return policy.
                </p>
              </div>

            </div>


            <div className='why-shopfy-benefit payment-benefit'>

              <div className='benefit-icon'>
                <h1>🛡️</h1>
              </div>

              <div className='benefit-title'>
                <p>
                  Secure <br />
                  payment
                </p>
              </div>

              <div className='benefit-description'>
                <p>
                  Your data is <br />
                  always protected.
                </p>
              </div>

            </div>


            <div className='why-shopfy-button'>

              <Link to="/quotes">
                Discover Our Story →
              </Link>

            </div>

          </div>

        </section>

        <div className='reviews-section'> 
 
  <div className='reviews-container'> 

    <div className=''>

      <img src={image28} alt="" />

    </div>
 
    <div className='reviews-label'> 
 
      <p><strong>Real Stories</strong></p> 
 
    </div> 
 
    <div className='reviews-title'> 
 
      <h1>𝕎𝕙𝕒𝕥 𝕆𝕦𝕣 ℂ𝕦𝕤𝕥𝕠𝕞𝕖𝕣𝕤 <br /> 
       <span>𝕊𝕒𝕪</span> 
      </h1> 
 
    </div> 
 
    <div className='reviews-description'> 
 
      <p>Real people. Real experiences. See why thousands <br /> 
        choose ShopfyBrand for their everyday style, <br /> 
        comfort and confidence. 
      </p> 
 
    </div> 
 
    <div className='reviews-stats'> 
 
      <div className='review-stat'> 
 
        <div className='review-stat-icon'> 
 
          <h1>⭐</h1> 
 
        </div> 
 
        <div className='review-stat-info'> 
 
          <h3>4.8/5</h3> 
 
          <p>Average Rating</p> 
 
        </div> 
 
      </div> 
 
      <div className='review-stat'> 
 
        <div className='review-stat-icon'> 
 
          <h1>👥</h1> 
 
        </div> 
 
        <div className='review-stat-info'> 
 
          <h3>50K</h3> 
 
          <p>Happy Customers</p> 
           
        </div> 
 
      </div> 
 
      <div className='review-stat'> 
 
        <div className='review-stat-icon'> 
 
          <h1>🛡️</h1> 
 
        </div> 
 
        <div className='review-stat-info'> 
 
          <h3>100%</h3> 
 
          <p>Authentic Riveiws</p> 
 
        </div> 
 
      </div> 
 
    </div> 
 
    <div className='reviews-slider'> 
 
        <button className='reviews-prev'>‹</button> 
 
        <div className='review-card'> 
 
          <div className='review-header'> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Sarah Johnson ✓</h4> 
               
              <div>⭐⭐⭐⭐⭐</div> 
 
              <span>2 days ago</span> 
 
            </div> 
             
          </div> 
 
          <p> 
            “Amazing quality and super fast delivery! <br /> 
             I ordered my sneakers and they arrived in <br /> 
             just 3 days. Highly recommend ShopfyBrand!” 
          </p> 
 
          <div className='review-product'> 
 
            <img src={image1} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Nike Air Max 270</span> 
               
              <small>Sneakers</small> 
 
            </div> 
 
            <div className='review-verified'> 
 
              🔵 Verified Buyer 
 
            </div> 
 
          </div> 
 
        </div> 
 
        <div className='review-card'> 
 
          <div className='review-header'> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Mike Carter ✓</h4> 
               
              <div>⭐⭐⭐⭐⭐</div> 
 
              <span>4 days ago</span> 
 
            </div> 
             
          </div> 
 
          <p> 
            “The best online store! Great prices, <br /> 
             original products and excellent customer <br /> 
             support. I'll definitely shop here again.” 
          </p> 
 
          <div className='review-product'> 
 
            <img src={image18} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Nike Backpack</span> 
               
              <small>Bags</small> 
 
            </div> 
 
            <div className='review-verified'> 
 
              🔵 Verified Buyer 
               
            </div> 
 
          </div> 
 
        </div> 
 
        <div className='review-card'> 
 
          <div className='review-header'> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Emily Davis ✓</h4> 
               
              <div>⭐⭐⭐⭐⭐</div> 
 
              <span>1 week ago</span> 
 
            </div> 
             
          </div> 
 
          <p> 
            “I love the variety of products and how easy <br /> 
             it is to navigate the site. The quality is <br /> 
             always top-notch!” 
          </p> 
 
          <div className='review-product'> 
 
            <img src={image23} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Apple AirPods</span> 
               
              <small>Accessories</small> 
 
            </div> 
 
            <div className='review-verified'> 
 
              🔵 Verified Buyer 
               
            </div> 
 
          </div> 
 
        </div> 
 
        <div className='review-card'> 
 
          <div className='review-header'> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>James Wilson ✓</h4> 
               
              <div>⭐⭐⭐⭐⭐</div> 
 
              <span>1 week ago</span> 
 
            </div> 
             
          </div> 
 
          <p> 
            “Perfect experience from start to finish. <br /> 
             The return process was simple and fast. <br /> 
             ShopfyBrand is now my go-to store!” 
          </p> 
 
          <div className='review-product'> 
 
            <img src={image17} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Nike Windrunner Jacket</span> 
               
              <small>Jackets</small> 
 
            </div> 
 
            <div className='review-verified'> 
 
              🔵 Verified Buyer 
               
            </div> 
 
          </div> 
 
        </div> 
 
        <div className='review-card'> 
 
          <div className='review-header'> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Anna Petrova ✓</h4> 
               
              <div>⭐⭐⭐⭐⭐</div> 
 
              <span>1 week ago</span> 
 
            </div> 
             
          </div> 
 
          <p> 
            “Great selection, fast delivery, and excellent <br /> 
             support. I always find what I need here!” 
          </p> 
 
          <div className='review-product'> 
 
            <img src={image19} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Ray-Ban Wayfarer</span> 
               
              <small>Accessories</small> 
 
            </div> 
 
            <div className='review-verified'> 
 
              🔵 Verified Buyer 
               
            </div> 
 
          </div> 
 
        </div> 
 
        <div className="review-card"> 
 
          <div className="review-header"> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>David Brown ✓</h4> 
              <div>⭐⭐⭐⭐⭐</div> 
              <span>2 weeks ago</span> 
 
            </div> 
 
          </div> 
 
          <p> 
            “Excellent products and very quick delivery. 
            Everything arrived perfectly packaged and 
            exactly as described!” 
          </p> 
 
          <div className="review-product"> 
 
            <img src={image22} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Nike Air Max 270</span> 
              <small>Sneakers</small> 
 
            </div> 
 
          </div> 
 
          <div className="verified"> 
            🔵 Verified Buyer 
          </div> 
 
        </div> 
 
        <div className="review-card"> 
 
          <div className="review-header"> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Olivia Smith ✓</h4> 
              <div>⭐⭐⭐⭐⭐</div> 
              <span>2 weeks ago</span> 
 
            </div> 
 
          </div> 
 
          <p> 
            “Absolutely love my new bag! The quality is 
            amazing and it looks even better in person. 
            Definitely worth the price.” 
          </p> 
 
          <div className="review-product"> 
 
            <img src={image20} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Leather Backpack</span> 
              <small>Bags</small> 
 
            </div> 
 
          </div> 
 
          <div className="verified"> 
            🔵 Verified Buyer 
          </div> 
 
        </div> 
 
        <div className="review-card"> 
 
          <div className="review-header"> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Daniel Miller ✓</h4> 
              <div>⭐⭐⭐⭐⭐</div> 
              <span>3 weeks ago</span> 
 
            </div> 
 
          </div> 
 
          <p> 
            “Fast shipping and great customer service. 
            The headphones sound fantastic and the 
            quality is better than I expected!” 
          </p> 
 
          <div className="review-product"> 
 
            <img src={image23} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Wireless Headphones</span> 
              <small>Electronics</small> 
 
            </div> 
 
          </div> 
 
          <div className="verified"> 
            🔵 Verified Buyer 
          </div> 
 
        </div> 
 
        <div className="review-card"> 
 
          <div className="review-header"> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Sophia Wilson ✓</h4> 
              <div>⭐⭐⭐⭐⭐</div> 
              <span>3 weeks ago</span> 
 
            </div> 
 
          </div> 
 
          <p> 
            “Beautiful jacket and perfect fit! I really 
            like the design and the material feels very 
            premium. Highly recommended!” 
          </p> 
 
          <div className="review-product"> 
 
            <img src={image16} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Windrunner Jacket</span> 
              <small>Clothing</small> 
 
            </div> 
 
          </div> 
 
          <div className="verified"> 
            🔵 Verified Buyer 
          </div> 
 
        </div> 
 
        <div className="review-card"> 
 
          <div className="review-header"> 
 
            <img src="" alt="" /> 
 
            <div className='review-user-info'> 
 
              <h4>Alex Johnson ✓</h4> 
              <div>⭐⭐⭐⭐⭐</div> 
              <span>1 month ago</span> 
 
            </div> 
 
          </div> 
 
          <p> 
            “ShopfyBrand has become my favorite online 
            store. Great products, affordable prices, 
            and delivery is always on time!” 
          </p> 
 
          <div className="review-product"> 
 
            <img src={image24} alt="" /> 
 
            <div className='review-product-info'> 
 
              <span>Classic Sunglasses</span> 
              <small>Accessories</small> 
 
            </div> 
 
          </div> 
 
          <div className="verified"> 
            🔵 Verified Buyer 
          </div> 
 
        </div> 
 
        <button className='reviews-next'>›</button> 
 
    </div> 
 
    <div className='community-section'> 
 
      <div className='community-label'> 
 
        <p>Join Our Community</p> 
 
      </div> 
 
      <div className='community-title'> 
         
        <h1>Be part of the <span>ShopfyBrand</span> family</h1> 
 
      </div> 
 
      <div className='community-description'> 
 
        <p>Get exlusive offers, new arrivals and special discounts.</p> 
 
      </div> 
 
      <div className='community-button'> 
 
        <Link>Shop Now</Link> 
 
      </div> 
 
    </div> 
 
  </div>
  
  </div>

  <footer className='footer'> 
 
    <div className='footer-container'> 
 
      <div className='footer-brand'> 
 
        <div className='footer-logo'> 
 
          <img src={image29} alt="" /> 
 
        </div> 
 
        <div className='footer-brand-name'> 
 
          <h2><strong>Shopfy</strong>Brand</h2> 
 
        </div> 
 
        <div className='footer-tagline'> 
           
          <p><strong>Your style. Your choice.</strong></p> 
 
        </div> 
 
        <div className='footer-description'> 
 
          <p>We bring you quality products for your <br /> 
            everyday lifestyle 
          </p> 
 
        </div> 
 
        <div className='footer-social-instagram'> 
 
          <img src={image30} alt="" /> 
 
        </div> 
 
        <div className='footer-social-tiktok'> 
 
          <img src={image31} alt="" /> 
 
        </div> 
 
        <div className='footer-social-x'> 
 
          <img src={image32} alt="" /> 
 
        </div> 
 
      </div> 
 
      <div className='footer-links'> 
 
        <div className='footer-column'> 
 
          <h3>Shop</h3> 
 
          <p>Products</p> 
 
          <p>New Arriavals</p> 
 
          <p>Categories</p> 
 
          <p>Best Sellers</p> 
 
        </div> 
 
        <div className='footer-column'> 
 
          <h3>Company</h3> 
 
          <p>About Us</p> 
 
          <p>Our Brand</p> 
 
          <p>Reviews</p> 
 
          <p>Careers</p> 
           
        </div> 
 
        <div className='footer-column'> 
 
          <h3>Help</h3> 
 
          <p>Contact Us</p> 
 
          <p>FAQ</p> 
 
          <p>Shipping</p> 
 
          <p>Returns</p> 
           
        </div> 
 
      </div> 
 
      <div className='footer-newsletter'> 
 
        <h3><strong>Stay in the loop</strong></h3> 
 
        <p>Get 10% off your first order</p> 
 
        <div className='footer-email'> 
 
          <input type="email" placeholder='Your email address'/> 
 
          <button>➜</button> 
 
        </div> 
 
      </div> 
 
      <div className='footer-services'> 
 
        <div className='footer-service'> 
 
          <h1>🛡️</h1> 
 
          <h2><strong>Secure Payment</strong></h2> 
 
          <p>100% safe and secure</p> 
 
        </div> 
 
        <div className='footer-service'> 
 
          <h1>🚚</h1> 
 
          <h2><strong>Fast Delivery</strong></h2> 
 
          <p>On orders over $50</p> 
           
        </div> 
 
        <div className='footer-service'> 
 
          <h1>🔄</h1> 
 
          <h2><strong>Easy Returns</strong></h2> 
 
          <p>30 days policy</p> 
           
        </div> 
 
      </div> 
 
      <div className='footer-bottom'> 
 
        <p>© 2026 ShopfyBrand. All rights reserved.</p> 
 
        <div className='footer-legal'> 
 
          <p>Privacy</p> 
 
          <p>Terms</p> 
 
          <p>Cookies</p> 
 
        </div> 
 
      </div> 
 
    </div> 
 
  </footer>

      </div>

    </div>
    </>
  )
}

export default App