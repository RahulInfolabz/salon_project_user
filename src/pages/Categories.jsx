import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Categories() {
    return (
        <div>
            <Header />
            <CategoriesContent />
            <Footer />
        </div>
    )
}

function CategoriesContent() {
    return (
        <>
            <Breadcrumbs pageTitle="Categories" />
            <CategoriesCards />
            <Appointment />
        </>
    )
}

function CategoriesCards() {
    let [categories, setCategories] = useState([]);
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);


    async function FetchCategories() {
        try {
            setLoading(true);
            let response = await axios.get("https://salon-project-backend.onrender.com/categories");
            if (response.data.data) {
                setCategories(response.data.data);
            }

        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchCategories();
    }, [])


    if (error) return <h2>{error}</h2>

    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Our Categories</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {
                            loading ? <>

                                {categories.map((value, index) => {
                                    return (
                                        <>

                                            <div className="col-sm-6 col-md-4">
                                                <div className="gallery-item">

                                                    {/* IMAGE SKELETON */}
                                                    <div className="skeleton skeleton-gallery-img"></div>

                                                    {/* CAPTION SKELETON */}
                                                    <div className="gallery-caption text-center">
                                                        <div className="skeleton skeleton-icon"></div>
                                                        <div className="skeleton skeleton-title"></div>
                                                        <div className="skeleton skeleton-text"></div>
                                                        <div className="skeleton skeleton-text short"></div>
                                                    </div>

                                                </div>
                                            </div>
                                        </>
                                    )
                                })}


                            </> :
                                (
                                    <>
                                        {categories ? <>

                                            {
                                                categories.map((value, index) => {
                                                    return (
                                                        <>
                                                            <div className="col-sm-6 col-md-4">
                                                                <div className="gallery-item wow fadeIn">
                                                                    <Link to={`/subcategoriesbycategory/${value._id}`} className="venobox" data-gall="gallery">
                                                                        <img src={value.category_image} alt />
                                                                        <div className="gallery-caption text-center">
                                                                            <i className="fa fa-heart-o" />
                                                                            <h3>{value.category_name}</h3>
                                                                            <p>{value.category_description}</p>
                                                                        </div>
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </>
                                                    )
                                                })
                                            }

                                        </> :
                                            <>
                                                <h3>Categories Not Found.</h3>
                                            </>}

                                    </>
                                )
                        }

                    </div>
                </div>
            </section>

        </>
    )
}

export default Categories
