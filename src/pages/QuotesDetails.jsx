import {
    Quote,
    UserRound,
    Hash
} from 'lucide-react'

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const QuotesDetails = () => {

    const { assd } = useParams()

    const [value, setValue] = useState({})

    const [loading, setLoading] = useState(false)


    useEffect(() => {

        setLoading(true)

        const fetching = async () => {

            try {

                const response = await (
                    await fetch(
                        `https://dummyjson.com/quotes/${assd}`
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

    }, [assd])


    if (loading) {

        return (

            <h1>
                Loading...
            </h1>

        )

    } else {

        return (

            <div className='quotes-details'>

                <div className='container'>


                    {/* =================================
                        QUOTE
                    ================================= */}

                    <div className='right-side'>

                        <div className='quote-big-card'>

                            <div className='quote-big-icon'>
                                “
                            </div>

                            <p className='quote-big-text'>
                                {value.quote}
                            </p>

                        </div>

                    </div>


                    {/* =================================
                        QUOTE INFORMATION
                    ================================= */}

                    <div className='left-side'>


                        <p className='quote-category'>

                            <Quote />

                            Inspiration

                        </p>


                        <h1 className='quote-title'>

                            {value.author}

                        </h1>


                        <p className='quote-id'>

                            <Hash />

                            Quote #{value.id}

                        </p>


                        <p className='quote-description'>

                            💬 {value.quote}

                        </p>


                        <p className='quote-author'>

                            👤 Written by {value.author}

                        </p>


                        <p className='quote-status'>

                            🟢 Available

                        </p>


                        <button className='view-quote-button'>

                            ✨ Read Quote

                        </button>


                    </div>


                    {/* =================================
                        QUOTE INFORMATION CARDS
                    ================================= */}

                    <div className='under-side'>


                        <div className='under-card'>

                            <p className='under-text'>

                                💬
                                <br />

                                Quote

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                👤
                                <br />

                                {value.author}

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                🔢
                                <br />

                                #{value.id}

                            </p>

                        </div>


                    </div>


                    {/* =================================
                        QUOTE EXTRA INFORMATION
                    ================================= */}

                    <div className='quote-info-section'>


                        <h1 className='quote-info-title'>

                            💡 Quote Information

                        </h1>


                        <div className='quote-info-list'>


                            <div className='quote-info-card'>

                                <span>
                                    Quote ID
                                </span>

                                <strong>
                                    #{value.id}
                                </strong>

                            </div>


                            <div className='quote-info-card'>

                                <span>
                                    Author
                                </span>

                                <strong>
                                    {value.author}
                                </strong>

                            </div>


                            <div className='quote-info-card'>

                                <span>
                                    Type
                                </span>

                                <strong>
                                    Inspiration
                                </strong>

                            </div>


                            <div className='quote-info-card'>

                                <span>
                                    Status
                                </span>

                                <strong>
                                    Available
                                </strong>

                            </div>


                        </div>


                    </div>


                    {/* =================================
                        QUOTE TEXT
                    ================================= */}

                    <div className='quote-text-section'>


                        <h1 className='quote-text-title'>

                            ✨ Full Quote

                        </h1>


                        <div className='quote-text-card'>


                            <Quote />


                            <p>

                                {value.quote}

                            </p>


                            <span>

                                — {value.author}

                            </span>


                        </div>


                    </div>


                </div>

            </div>

        )

    }

}


export default QuotesDetails