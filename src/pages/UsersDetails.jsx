import {
    CircleUserRound,
    Mail,
    Phone,
    MapPin,
    BriefcaseBusiness,
    UserRound
} from 'lucide-react'

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const UsersDetails = () => {

    const { aasd } = useParams()

    const [value, setValue] = useState({})

    const [loading, setLoading] = useState(false)


    useEffect(() => {

        setLoading(true)

        const fetching = async () => {

            try {

                const response = await (
                    await fetch(
                        `https://dummyjson.com/users/${aasd}`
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

    }, [aasd])


    if (loading) {

        return (

            <h1>
                Loading...
            </h1>

        )

    } else {

        return (

            <div className='users-details'>

                <div className='container'>


                    {/* =================================
                        USER IMAGE
                    ================================= */}

                    <div className='right-side'>

                        <img
                            className='user-img'
                            src={value.image}
                            alt=""
                        />

                    </div>


                    {/* =================================
                        USER INFORMATION
                    ================================= */}

                    <div className='left-side'>


                        <p className='user-category'>

                            <UserRound />

                            {value.gender}

                        </p>


                        <h1 className='user-title'>

                            {value.firstName} {value.lastName}

                        </h1>


                        <p className='user-username'>

                            @{value.username}

                        </p>


                        <p className='user-age'>

                            🎂 {value.age} years old

                        </p>


                        <p className='user-email'>

                            <Mail />

                            {value.email}

                        </p>


                        <p className='user-phone'>

                            <Phone />

                            {value.phone}

                        </p>


                        <p className='user-address'>

                            <MapPin />

                            {value.address?.city},
                            {value.address?.state},
                            {value.address?.country}

                        </p>


                        <p className='user-company'>

                            <BriefcaseBusiness />

                            {value.company?.title}

                        </p>


                        <button className='view-user-button'>

                            👤 View Profile

                        </button>


                    </div>


                    {/* =================================
                        USER INFORMATION CARDS
                    ================================= */}

                    <div className='under-side'>


                        <div className='under-card'>

                            <p className='under-text'>

                                💼
                                <br />

                                {value.company?.department}

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                🏢
                                <br />

                                {value.company?.name}

                            </p>

                        </div>


                        <div className='under-card'>

                            <p className='under-text'>

                                📍
                                <br />

                                {value.address?.city}

                            </p>

                        </div>


                    </div>


                    {/* =================================
                        USER EXTRA INFORMATION
                    ================================= */}

                    <div className='user-info-section'>


                        <h1 className='user-info-title'>

                            👤 Personal Information

                        </h1>


                        <div className='user-info-list'>


                            <div className='user-info-card'>

                                <span>
                                    First Name
                                </span>

                                <strong>
                                    {value.firstName}
                                </strong>

                            </div>


                            <div className='user-info-card'>

                                <span>
                                    Last Name
                                </span>

                                <strong>
                                    {value.lastName}
                                </strong>

                            </div>


                            <div className='user-info-card'>

                                <span>
                                    Username
                                </span>

                                <strong>
                                    @{value.username}
                                </strong>

                            </div>


                            <div className='user-info-card'>

                                <span>
                                    University
                                </span>

                                <strong>
                                    {value.university}
                                </strong>

                            </div>


                        </div>


                    </div>


                    {/* =================================
                        USER CONTACT
                    ================================= */}

                    <div className='user-contact-section'>


                        <h1 className='user-contact-title'>

                            📞 Contact Information

                        </h1>


                        <div className='user-contact-list'>


                            <div className='user-contact-card'>

                                <Mail />

                                <div>

                                    <span>
                                        Email
                                    </span>

                                    <p>
                                        {value.email}
                                    </p>

                                </div>

                            </div>


                            <div className='user-contact-card'>

                                <Phone />

                                <div>

                                    <span>
                                        Phone
                                    </span>

                                    <p>
                                        {value.phone}
                                    </p>

                                </div>

                            </div>


                            <div className='user-contact-card'>

                                <MapPin />

                                <div>

                                    <span>
                                        Address
                                    </span>

                                    <p>
                                        {value.address?.address},
                                        {value.address?.city}
                                    </p>

                                </div>

                            </div>


                        </div>


                    </div>


                </div>

            </div>

        )

    }
}


export default UsersDetails