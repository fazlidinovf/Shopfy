import {
    Utensils,
    Star,
    Clock,
    Users,
    ChefHat,
    Flame
} from 'lucide-react'

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const RecipesDetails = () => {

    const { asdd } = useParams()

    const [value, setValue] = useState({})

    const [loading, setLoading] = useState(false)


    useEffect(() => {

        setLoading(true)

        const fetching = async () => {

            try {

                const response = await (
                    await fetch(
                        `https://dummyjson.com/recipes/${asdd}`
                    )
                ).json()

                setValue(response)

            } catch (error) {

                console.error(error)

            } finally {

                setLoading(false)

            }

        }

        fetching()

    }, [asdd])


    if (loading) {

        return (

            <h1>
                Loading...
            </h1>

        )

    } else {

        return (

            <div className='recipes-details'>

                <div className='container'>


                    {/* =================================
                        RECIPE IMAGE
                    ================================= */}

                    <div className='right-side'>

                        <img
                            className='recipe-img'
                            src={value.image}
                            alt=""
                        />

                    </div>


                    {/* =================================
                        RECIPE INFORMATION
                    ================================= */}

                    <div className='left-side'>


                        <p className='recipe-category'>

                            <Utensils />

                            {value.cuisine}

                        </p>


                        <h1 className='recipe-title'>

                            {value.name}

                        </h1>


                        <p className='recipe-rating'>

                            <Star />

                            {value.rating}

                            {' '}({value.reviewCount} reviews)

                        </p>


                        <p className='recipe-time'>

                            <Clock />

                            {value.prepTimeMinutes + value.cookTimeMinutes} minutes total

                        </p>


                        <span className='recipe-difficulty'>

                            <ChefHat />

                            {value.difficulty}

                        </span>


                        <p className='recipe-description'>

                            🍽️ {value.mealType?.join(' • ')}

                        </p>


                        <p className='recipe-calories'>

                            🔥 {value.caloriesPerServing} calories per serving

                        </p>


                        <p className='recipe-servings'>

                            👥 {value.servings} servings

                        </p>


                        <button className='view-recipe-button'>

                            🍳 Cook Recipe

                        </button>


                    </div>


                    {/* =================================
                        RECIPE INFORMATION CARDS
                    ================================= */}

                    <div className='under-side'>


                        <div className='under-card'>

                            <p className='under-text'>

                                ⏱️
                                <br />

                                Prep: {value.prepTimeMinutes} min

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                🔥
                                <br />

                                Cook: {value.cookTimeMinutes} min

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                👥
                                <br />

                                {value.servings} servings

                            </p>

                        </div>


                    </div>


                    {/* =================================
                        RECIPE EXTRA INFORMATION
                    ================================= */}

                    <div className='recipe-info-section'>


                        <h1 className='recipe-info-title'>

                            👨‍🍳 Recipe Information

                        </h1>


                        <div className='recipe-info-list'>


                            <div className='recipe-info-card'>

                                <span>
                                    Cuisine
                                </span>

                                <strong>
                                    {value.cuisine}
                                </strong>

                            </div>


                            <div className='recipe-info-card'>

                                <span>
                                    Difficulty
                                </span>

                                <strong>
                                    {value.difficulty}
                                </strong>

                            </div>


                            <div className='recipe-info-card'>

                                <span>
                                    Rating
                                </span>

                                <strong>
                                    ⭐ {value.rating}
                                </strong>

                            </div>


                            <div className='recipe-info-card'>

                                <span>
                                    Calories
                                </span>

                                <strong>
                                    {value.caloriesPerServing}
                                </strong>

                            </div>


                        </div>


                    </div>


                    {/* =================================
                        INGREDIENTS
                    ================================= */}

                    <div className='ingredients-section'>


                        <h1 className='ingredients-title'>

                            🥕 Ingredients

                        </h1>


                        <div className='ingredients-list'>


                            {value.ingredients?.map((ingredient, index) => (

                                <div
                                    className='ingredient-card'
                                    key={index}
                                >

                                    <span>
                                        {index + 1}
                                    </span>

                                    <p>
                                        {ingredient}
                                    </p>

                                </div>

                            ))}


                        </div>


                    </div>


                    {/* =================================
                        INSTRUCTIONS
                    ================================= */}

                    <div className='instructions-section'>


                        <h1 className='instructions-title'>

                            📖 Instructions

                        </h1>


                        <div className='instructions-list'>


                            {value.instructions?.map((instruction, index) => (

                                <div
                                    className='instruction-card'
                                    key={index}
                                >

                                    <span>
                                        {index + 1}
                                    </span>

                                    <p>
                                        {instruction}
                                    </p>

                                </div>

                            ))}


                        </div>


                    </div>


                    {/* =================================
                        TAGS
                    ================================= */}

                    <div className='tags-section'>


                        <h1 className='tags-title'>

                            🏷️ Tags

                        </h1>


                        <div className='tags-list'>


                            {value.tags?.map((tag, index) => (

                                <span
                                    className='recipe-tag'
                                    key={index}
                                >

                                    #{tag}

                                </span>

                            ))}


                        </div>


                    </div>


                </div>

            </div>

        )

    }

}


export default RecipesDetails