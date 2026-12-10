import { CircleUserRound, Flame, Mail, MessageCircleQuestionMark, Receipt, ShoppingCart, Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Details = () => {

    const { asd } = useParams()
    const [value, setValue] = useState({})
    const [loading, setLoading] = useState(false)
    
useEffect(() => {
    setLoading(true)

    const fetching = async () => {

    try {
                const response = await (await fetch(`https://dummyjson.com/products/${asd}`)).json()
            
            setValue(response)

    } catch (error) {
        console.error(error)
    } finally {
        setLoading(false)
    }
}
fetching()
        }, [asd])

    if (loading) {
        return (
            <h1>Loading...</h1>
        )
    } else {
        return (
            <div className='details'>

                <div className='container'>

                    <div className='right-side'>

                        <img className='product-img' src={value.thumbnail} alt="" />

                    </div>

                    <div className='left-side'>

                        <p className='product-category'><ShoppingCart /> {value.category}</p>

                        <h1 className='product-title'>{value.title}</h1>

                        <p className='product-rating'><Star /> {value.rating}</p>

                        <p className='product-price'><Receipt /> ${value.price}</p>

                        <span className='product-discount'>
                            <Flame /> -{value.discountPercentage}%
                        </span>

                        <p className='product-description'>
                            📝 {value.description}
                        </p>

                        <p className='product-status'>
                            🟢 {value.availabilityStatus}
                        </p>

                        <p className='product-stock'>
                            📦 {value.stock} шт. осталось
                        </p>

                        <button className='add-to-cart'>
                            🛒 Add to Cart
                        </button>

                    </div>

                    <div className='under-side'>

                        <div className='under-card'>
                            <p className='under-text'>
                                🚚 {value.shippingInformation}
                            </p>
                        </div>

                        <div className='under-card'>
                            <p className='under-text'>
                                🔄 {value.returnPolicy}
                            </p>
                        </div>

                        <div className='under-card'>
                            <p className='under-text'>
                                🛡️ {value.warrantyInformation}
                            </p>
                        </div>

                    </div>

                    <div className='reviews-section'>

                        <h1 className='reviews-title'>
                            💬 Reviews
                        </h1>

                        <div className='reviews-list'>

                            {value.reviews?.map((review, index) => (

                                <div className='review-card' key={index}>

                                    <p className='review-rating'>
                                        <Star /> {review.rating}
                                    </p>

                                    <p className='review-comment'>
                                        <MessageCircleQuestionMark /> {review.comment}
                                    </p>

                                    <span className='review-name'>
                                        <CircleUserRound /> {review.reviewerName}
                                    </span>

                                    <p className='review-email'>
                                        <Mail /> {review.reviewerEmail}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>
        )
    }
}

export default Details