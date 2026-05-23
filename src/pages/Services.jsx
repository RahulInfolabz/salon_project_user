import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Services() {
    return (
        <div>
            <Header />
            <ServicesContent />
            <Footer />
        </div>
    )
}


function ServicesContent() {
    return (
        <>
            <Breadcrumbs pageTitle="Services" />
            <ServicesCards />
            <Appointment />
        </>
    )
}

function ServicesCards() {
    let [Services, setServices] = useState([]);
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);


    async function FetchServices() {
        try {
            setLoading(true);
            let response = await axios.get("https://salon-project-backend.onrender.com/services");
            if (response.data.data) {
                setServices(response.data.data.slice(0, 6));
            }

        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchServices();
    }, [])


    if (error) return <h2>{error}</h2>

    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Our Services</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">

                        {loading ? <><h1>Loading ...</h1></> :
                            (<>
                                {Services ? <>

                                    {Services.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-md-4">
                                                    <div className="service-item wow fadeIn">
                                                        <div className="thumb">
                                                            <Link to={`/servicesdetails/${value._id}`}><img style={{ height: "200px" }} src={value.service_image} alt /></Link>
                                                        </div>
                                                        <div className="service-info text-center">
                                                            <h3><Link to={`/servicesdetails/${value._id}`}>{value.service_name}</Link></h3>
                                                            <p>{value.service_description}</p>
                                                            <Link to={`/servicesdetails/${value._id}`} className="btn btn-default">Read More</Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )
                                    })}

                                </> : <><h2>Services Not Found.</h2></>}
                            </>)}


                    </div>
                </div>
            </section>

        </>

    )
}

export default Services
