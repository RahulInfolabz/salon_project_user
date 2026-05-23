import React, { useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Appointment from '../common/Appointment'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import CheckToken from '../utils/CheckToken'
import api from '../utils/AxiosConfig'

function Contact() {
    return (
        <div>
            <Header />
            <ContactContent />
            <Footer />
        </div>
    )
}

function ContactContent() {
    return (<>
        <Breadcrumbs pageTitle="Contact Us" />
        <ContactForm />
        <Appointment />
    </>)
}

function ContactForm() {
    let [inquiry, setInquiry] = useState({
        inquiry_subject: "",
        inquiry_message: ""
    });

    function handelInputChange(e) {
        setInquiry((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    async function handelSubmit(e) {
        e.preventDefault();
        try {
            let response = await api.post("/user/addGeneralInquiry", inquiry);
            console.log(response.data);
            if (response.data.success) {
                alert(response.data.message);
                setInquiry({
                    inquiry_message: "",
                    inquiry_subject: ""
                })
            }
        } catch (e) {
            alert(e.response.data.message);
            setInquiry({
                inquiry_message: "",
                inquiry_subject: ""
            })

        }
    }

    console.log(inquiry);


    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="contact-info text-center wow fadeIn">
                                <i className="fa fa-phone-square" />
                                <h3>Make a Call</h3>
                                <p><a href="tel:+61383766284">+61 3 8376 6284</a><br /><a href="tel:+61383766284">+61 3 8376 6284</a></p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-info text-center wow fadeIn">
                                <i className="fa fa-envelope-open-o" />
                                <h3>Send a Mail</h3>
                                <p><a href="mailto:info@example.com">info@example.com</a><br /><a href="mailto:info@example.com">info@example.com</a></p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-info text-center wow fadeIn">
                                <i className="fa fa-map-marker" />
                                <h3>Find Us</h3>
                                <p>123 West Street, Melbourne <br />Victoria 3000 Australia</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Have Any Question?</span></h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12 col-lg-8 offset-lg-2">
                            <form id="contactForm" onSubmit={handelSubmit} className="contact-form wow fadeIn" data-toggle="validator" method="post">

                                <div className="form-group">
                                    <input placeholder="Subject" id="subject" onChange={handelInputChange} className="form-control" name="inquiry_subject" value={inquiry.inquiry_subject} type="text" required data-error="Please enter your inquiry subject" />
                                    <div className="help-block with-errors" />
                                </div>
                                <div className="form-group">
                                    <textarea placeholder="Message" id="message" onChange={handelInputChange} cols={20} rows={8} name='inquiry_message' value={inquiry.inquiry_message} className="form-control" required data-error="Please enter your message" />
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
            </section>
        </>
    )
}


export default Contact
