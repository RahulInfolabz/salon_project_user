import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import { useLocation } from 'react-router-dom'

function ServicesBySubcategory() {
    return (
        <div>
            <Header />
            <ServicesBySubcategoryContent />
            <Footer />
        </div>
    )
}


function ServicesBySubcategoryContent() {
    return (
        <>
            <Breadcrumbs pageTitle="ServicesBySubcategory" />
            <ServicesBySubcategoryCards />
            <Appointment />
        </>
    )
}

function ServicesBySubcategoryCards() {
    let id = useLocation().pathname.split("/")[2];
    let [ServicesBySubcategory, setServicesBySubcategory] = useState([]);
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);


    async function FetchServicesBySubcategory() {
        try {
            setLoading(true);
            let response = await axios.get(`https://salon-project-backend.onrender.com/services?subcategory_id=${id}`);
            if (response.data.data) {
                setServicesBySubcategory(response.data.data.slice(0, 6));
            }

        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchServicesBySubcategory();
    }, [])


    if (error) return <h2>{error}</h2>

    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Our ServicesBySubcategory</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">

                        {loading ? <><h1>Loading ...</h1></> :
                            (<>
                                {ServicesBySubcategory ? <>

                                    {ServicesBySubcategory.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-md-4">
                                                    <div className="service-item wow fadeIn">
                                                        <div className="thumb">
                                                            <a href={`/servicesdetails/${value._id}`}><img style={{ height: "200px" }} src={value.service_image} alt /></a>
                                                        </div>
                                                        <div className="service-info text-center">
                                                            <h3><a href={`/servicesdetails/${value._id}`}>{value.service_name}</a></h3>
                                                            <p>{value.service_description}</p>
                                                            <a href={`/servicesdetails/${value._id}`} className="btn btn-default">Read More</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )
                                    })}

                                </> : <><h2>ServicesBySubcategory Not Found.</h2></>}
                            </>)}


                    </div>
                </div>
            </section>

        </>

    )
}

export default ServicesBySubcategory
