import React, { useEffect, useState } from 'react'
import Breadcrumbs from '../common/Breadcrumbs'
import Header from '../common/Header'
import Footer from '../common/Footer'
import axios from 'axios'
import CheckToken from '../utils/CheckToken'
import api from '../utils/AxiosConfig'

function Profile() {
    return (
        <div>
            <Header />
            <ProfileContent />
            <Footer />
        </div>
    )
}

function ProfileContent() {
    return (
        <>
            <Breadcrumbs pageTitle="Profile" />
            <UserProfileForm />
        </>
    )
}

function UserProfileForm() {
    let [user, setUser] = useState({});
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState("");


    async function FetchUserProfile() {
        try {
            let response = await api.get("/user/profile");
            console.log(response.data);
            setUser(response.data.data);
        } catch (e) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        FetchUserProfile();
    }, [])


    if (error) return <h2>{error}</h2>

    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    {loading ? (<h2>Loading...</h2>) :
                        <>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="section-title text-center">
                                        <h2><span>User Profile</span></h2>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Form */}
                            <div className="row">
                                <div className="col-md-12 col-lg-8 offset-lg-2">
                                    <form className="contact-form wow fadeIn">

                                        <div className="row">
                                            {/* Full Name */}
                                            <div className="col-md-12">
                                                <div className="form-group">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Full Name"
                                                        value={user.full_name}
                                                    />
                                                </div>
                                            </div>

                                            {/* Email */}
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="Email"
                                                        value={user.email}
                                                    />
                                                </div>
                                            </div>

                                            {/* Mobile */}
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Mobile Number"
                                                        value={user.mobile_no}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* City */}
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="City"
                                                value={user.city}
                                            />
                                        </div>

                                        {/* Profile Image */}
                                        <div className="form-group">
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>

                                        <div>
                                            <input
                                                type="image"
                                                className="form-control"
                                                style={{ width: "200px", height: "200px", borderRadius: "50%" }}
                                                src={user.profile_image ? user.profile_image : "https://img.freepik.com/free-vector/smiling-redhaired-boy-illustration_1308-176664.jpg?semt=ais_hybrid&w=740&q=80"}
                                            />
                                        </div>




                                        {/* Submit Button */}
                                        <div className="text-center">
                                            <button className="btn btn-primary">
                                                Update Profile
                                            </button>
                                        </div>

                                    </form>
                                </div>
                            </div>
                        </>

                    }


                </div>
            </section>
        </>
    )
}


export default Profile
