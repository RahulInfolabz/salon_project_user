import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'

function SubcategoryByCategory() {
    return (
        <div>
            <Header />
            <SubcategoryByCategoryContent />
            <Footer />
        </div>
    )
}

function SubcategoryByCategoryContent() {
    return (
        <>
            <Breadcrumbs pageTitle="SubcategoryByCategory" />
            <SubcategoryByCategoryCards />
            <Appointment />
        </>
    )
}

function SubcategoryByCategoryCards() {

    let id = useLocation().pathname.split("/")[2];

    let [SubcategoryByCategory, setSubcategoryByCategory] = useState([]);
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);


    async function FetchSubcategoryByCategory() {
        try {
            setLoading(true);
            let response = await axios.get(`https://salon-project-backend.onrender.com/subcategories?category_id=${id}`);
            if (response.data.data) {
                setSubcategoryByCategory(response.data.data);
            }

        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchSubcategoryByCategory();
    }, [])


    if (error) return <h2>{error}</h2>

    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Our SubcategoryByCategory</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {
                            loading ? <><h1>Loading.....</h1></> :
                                (
                                    <>
                                        {SubcategoryByCategory ? <>

                                            {
                                                SubcategoryByCategory.map((value, index) => {
                                                    return (
                                                        <>
                                                            <div className="col-sm-6 col-md-4">
                                                                <div className="gallery-item wow fadeIn">
                                                                    <Link to={`/servicesbysubcategory/${value._id}`} className="venobox" data-gall="gallery">
                                                                        <img src={value.subcategory_image} alt />
                                                                        <div className="gallery-caption text-center">
                                                                            <i className="fa fa-heart-o" />
                                                                            <h3>{value.subcategory_name}</h3>
                                                                            <p>{value.subcategory_description}</p>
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
                                                <h3>SubcategoryByCategory Not Found.</h3>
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

export default SubcategoryByCategory
