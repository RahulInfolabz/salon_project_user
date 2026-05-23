import React, { use, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import cookie from "js-cookie"

function Login() {
    return (
        <div>
            <LoginContent />
        </div>
    )
}

function LoginContent() {
    return (<>
        <LoginForm />
    </>)
}

function LoginForm() {
    let [user, setUser] = useState({
        email: "",
        password: "",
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
            let response = await axios.post("https://salon-project-backend.onrender.com/login", user);

            console.log(response.data);

            if (response.data.success) {
                setUser({
                    email: "",
                    password: "",
                })
                cookie.set("token", response.data.token);
                setLoading(false);
                alert(response.data.message);
                navigate("/");
            }
        } catch (e) {
            setUser({
                email: "",
                password: "",
            })
            alert(e.response.data.message || "Login Falied");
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
                                <h2><span>Login Now!</span></h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12 col-lg-8 offset-lg-2">
                            <form id="contactForm" onSubmit={handelSubmit} className="contact-form wow fadeIn" data-toggle="validator" method="post">

                                <div className="form-group">
                                    <input placeholder="Email Address" id="email" className="form-control" onChange={handelInputChnage} value={user.email} name="email" type="email" required data-error="Please enter your valid email address" />
                                    <div className="help-block with-errors" />
                                </div>


                                <div className="form-group">
                                    <input placeholder="Password" id="password" className="form-control" onChange={handelInputChnage} value={user.password} name="password" type="password" required data-error="Please enter your password" />
                                    <div className="help-block with-errors" />
                                </div>

                                <div className="text-center">
                                    <input value={loading ? "Fetching Account...." : "Login"} name="submit" className="btn btn-primary" type="submit" />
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


export default Login
