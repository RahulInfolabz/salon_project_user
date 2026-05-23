import React, { use, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Signup() {
    return (
        <div>
            <SignupContent />
        </div>
    )
}

function SignupContent() {
    return (<>
        <SignupForm />
    </>)
}

function SignupForm() {
    let [user, setUser] = useState({
        full_name: "",
        email: "",
        password: "",
        mobile_no: "",
        city: ""
    });

    let [loading, setLoading] = useState(false);

    let navigate = useNavigate();

    let handelInputChnage = (e) => {
        let { name, value } = e.target;
        setUser((prev) => ({
            ...prev,
            [name]: value
        }))

    }

    console.log(user);

    let handelSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            let response = await axios.post("https://salon-project-backend.onrender.com/signup", user);
            if (response.data.success) {
                alert(response.data.message);
                setUser({
                    full_name: "",
                    email: "",
                    password: "",
                    mobile_no: "",
                    city: ""
                })
                setLoading(false);
                navigate("/");
            }
        } catch (e) {
            alert(e.response.data.message || "Signup Falied");
            setLoading(false);

        }
    }

    return (
        <>
            <section className="section-spacing">
                <div className="container">

                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Signup Now!</span></h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12 col-lg-8 offset-lg-2">
                            <form id="contactForm" onSubmit={handelSubmit} className="contact-form wow fadeIn" data-toggle="validator" method="post">
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <input placeholder="Full Name" id="full_name" onChange={handelInputChnage} value={user.full_name} className="form-control" name="full_name" type="text" required data-error="Please enter your full name" />
                                            <div className="help-block with-errors" />
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <input placeholder="Email Address" id="email" className="form-control" onChange={handelInputChnage} value={user.email} name="email" type="email" required data-error="Please enter your valid email address" />
                                    <div className="help-block with-errors" />
                                </div>

                                <div className="form-group">
                                    <input placeholder="Phone Number" id="mobile_no" className="form-control" onChange={handelInputChnage} value={user.mobile_no} name="mobile_no" type="tel" required data-error="Please enter your valid phone number" />
                                    <div className="help-block with-errors" />
                                </div>

                                <div className="form-group">
                                    <input placeholder="City" id="city" className="form-control" name="city" onChange={handelInputChnage} value={user.city} type="text" required data-error="Please enter your city" />
                                    <div className="help-block with-errors" />
                                </div>


                                <div className="form-group">
                                    <input placeholder="Password" id="password" className="form-control" onChange={handelInputChnage} value={user.password} name="password" type="password" required data-error="Please enter your password" />
                                    <div className="help-block with-errors" />
                                </div>

                                <div className="text-center">
                                    <input value={loading ? "Creating Account...." : "Signup"} name="submit" className="btn btn-primary" type="submit" />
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


export default Signup
