import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api from '../utils/AxiosConfig'

function ServiceDetails() {
    return (
        <div>
            <Header />
            <ServiceDetailsContent />
            <Footer />
        </div>
    )
}

function ServiceDetailsContent() {
    return (
        <>
            <Breadcrumbs pageTitle="Service Details" />
            <ServiceDetailSection />
            <Appointment />
        </>
    )
}


function ServiceDetailSection() {

    let id = useLocation().pathname.split("/")[2];

    let [serviceDetails, setServiceDetails] = useState({});

    let [error, setError] = useState("");

    let [loading, setLoading] = useState(true);

    let [booking, setBooking] = useState({
        service_id: id,
        booking_date: "",
        notes: ""
    })

    console.log(booking);

    let navigate = useNavigate();

    async function FetchServiceDetails() {
        try {
            let response = await axios.get(`https://salon-project-backend.onrender.com/services/${id}`);
            setServiceDetails(response.data.data);
        } catch (e) {
            setError(e);
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 2000)
        }
    }


    useEffect(() => {
        FetchServiceDetails();
    }, [id])


    function handelInputChange(e) {
        setBooking((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    async function handelSubmit(e) {
        e.preventDefault();
        try {

            let bookingresponse = await api.post("/user/bookService", booking);
            console.log(bookingresponse.data);

            if (bookingresponse.data.success) {
                try {

                    let orderresponse = await api.post("/user/genOrderId", { booking_id: bookingresponse.data.booking });
                    console.log(orderresponse.data);
                    if (orderresponse.data.success) {

                        const { amount, currency, order_id, booking_id } = orderresponse.data.data;
                        // Set up RazorPay options
                        const options = {
                            key: "rzp_test_VQhEfe2NCXbbwI", // Replace with your RazorPay Key ID
                            amount: amount,
                            currency: currency,
                            name: "Your App Name",
                            description: "Test Transaction",
                            order_id: order_id,
                            handler: async (response) => {
                                console.log(response);

                                try {
                                    let verifyresponse = await api.post("/user/verifyPayment", {
                                        razorpay_order_id: response.razorpay_order_id,
                                        razorpay_payment_id: response.razorpay_payment_id,
                                        razorpay_signature: response.razorpay_signature,
                                        booking_id: booking_id
                                    })

                                    if (verifyresponse.data.success) {
                                        alert(verifyresponse.data.message);
                                        navigate("/services")
                                    }

                                } catch (e) {
                                    console.log(e);

                                }
                            },
                            prefill: {
                                name: "John Doe",
                                email: "john.doe@example.com",
                                contact: "9999999999",
                            },
                            theme: {
                                color: "#3399cc",
                            },
                        };

                        const paymentObject = new window.Razorpay(options);
                        paymentObject.open();

                    }


                } catch (e) {
                    console.log(e);

                }
            }


        } catch (e) {
            console.log(e);

        }

    }

    console.log(serviceDetails);


    if (error) return <h2>{error}</h2>


    return (
        <>
            <div>

                {loading ? <>
                    <section className="section-spacing">
                        <div className="container">
                            <div className="row">

                                {/* LEFT IMAGE SKELETON */}
                                <div className="col-md-4">
                                    <div className="service-item">
                                        <div className="thumb skeleton skeleton-img"></div>

                                        <div className="service-info text-center">
                                            <div className="skeleton skeleton-title"></div>
                                            <div className="skeleton skeleton-btn"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* RIGHT CONTENT SKELETON */}
                                <div className="col-md-8">
                                    <div className="service-details">
                                        <div className="skeleton skeleton-text short"></div>
                                        <div className="skeleton skeleton-text"></div>
                                        <div className="skeleton skeleton-text"></div>

                                        <div className="skeleton skeleton-text short"></div>
                                        <div className="skeleton skeleton-text short"></div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </section>
                </> :

                    <>
                        <section className="section-spacing">
                            <div className="container">
                                <div className="row">
                                    <div className="col-md-8 mx-auto">
                                        <div className="service-item wow fadeIn">
                                            <div className="thumb">
                                                <a href="service-single.html"><img src={serviceDetails.service_image} alt /></a>
                                            </div>
                                            <div className="service-info text-center">
                                                <h3><a href="service-single.html">{serviceDetails.service_name}</a></h3>
                                                <div className="service-details">
                                                    <h3>Duration: {serviceDetails.duration_mins}<br />Rs. {serviceDetails.price}</h3>
                                                    <p>{serviceDetails.service_description}</p>
                                                    <h3>Category : {serviceDetails.category.category_name}<br /></h3>
                                                    <h3>Category : {serviceDetails.subcategory.subcategory_name}<br /></h3>
                                                </div>

                                                <div className="row">
                                                    <div className="col-md-12 col-lg-8 offset-lg-2">
                                                        <form id="contactForm" onSubmit={handelSubmit} className="contact-form wow fadeIn" data-toggle="validator" method="post">

                                                            <div className="form-group">
                                                                <input id="booking_date" className="form-control" onChange={handelInputChange} name="booking_date" type="date" required data-error="Please enter your booking date" />
                                                                <div className="help-block with-errors" />
                                                            </div>
                                                            <div className="form-group">
                                                                <textarea placeholder="Notes" id="notes" cols={20} rows={8} onChange={handelInputChange} name='notes' className="form-control" required data-error="Please enter your notes" />
                                                                <div className="help-block with-errors" />
                                                            </div>
                                                            <div className="text-center">
                                                                <input defaultValue="Send Message" name="submit" className="btn btn-primary" type="submit" />
                                                                <div id="msgSubmit" className="hidden" />
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                    </>}


                {/* end services */}
                <section className="section-spacing inverse-bg">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="section-title text-center">
                                    <h2><span>You may also like</span></h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-4">
                                <div className="service-item wow fadeIn">
                                    <div className="thumb">
                                        <a href="service-single.html"><img src="../img/services/2.jpg" alt /></a>
                                    </div>
                                    <div className="service-info text-center">
                                        <h3><a href="service-single.html">Stone Message</a></h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</p>
                                        <a href="service-single.html" className="btn btn-default">Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="service-item wow fadeIn">
                                    <div className="thumb">
                                        <a href="service-single.html"><img src="../img/services/3.jpg" alt /></a>
                                    </div>
                                    <div className="service-info text-center">
                                        <h3><a href="service-single.html">Body Message</a></h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</p>
                                        <a href="service-single.html" className="btn btn-default">Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="service-item wow fadeIn">
                                    <div className="thumb">
                                        <a href="service-single.html"><img src="../img/services/5.jpg" alt /></a>
                                    </div>
                                    <div className="service-info text-center">
                                        <h3><a href="service-single.html">Aromatherapy</a></h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</p>
                                        <a href="service-single.html" className="btn btn-default">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12 text-center">
                                <a href="contact-us.html" className="btn btn-primary">Contact us</a>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end services */}
            </div>

        </>
    )
}

export default ServiceDetails
