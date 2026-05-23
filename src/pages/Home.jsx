import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Appointment from '../common/Appointment'
import Team from '../common/Team'

function Home() {
    return (
        <div>
            <Header />
            <HomeContent />
            <Footer />
        </div>
    )
}


function HomeContent() {
    return (
        <>
            <HomeBanner />
            <HomeServices />
            <HomeChooseUs />
            <HomePricing />
            <Appointment />
            <Team />
            <HomeGallery />
            <HomeFacts />
            <HomeTestimonial />
        </>
    )
}

function HomeBanner() {
    return (
        <>
            <section className="carousel slide" id="banner" data-ride="carousel" data-pause="false">
                <div className="carousel-inner">
                    <div className="carousel-item active" style={{ backgroundImage: 'url(img/banner/slide-1.jpg)' }}>
                        <div className="banner-caption">
                            <div className="container">
                                <div className="row">
                                    <div className="col-md-7">
                                        <div className="hero-text">
                                            <h6 className="animated fadeInDown">Consetetur Adipiscing</h6>
                                            <h1 className="animated fadeInUp">Soft &amp; Pure Spa Salon</h1>
                                            <p className="animated fadeInUp">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt ullamcorper magna, in tincidunt ex auctor et.</p>
                                            <a href="contact-us.html" className="btn btn-primary animated fadeInUp">Contact Us</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="carousel-item" style={{ backgroundImage: 'url(img/banner/slide-2.jpg)' }}>
                        <div className="banner-caption">
                            <div className="container">
                                <div className="row">
                                    <div className="col-md-7">
                                        <div className="hero-text">
                                            <h6 className="animated fadeInLeft">Consetetur Adipiscing</h6>
                                            <h1 className="animated fadeInLeft">Soft &amp; Pure Spa Salon</h1>
                                            <p className="animated fadeInLeft">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt ullamcorper magna, in tincidunt ex auctor et.</p>
                                            <a href="contact-us.html" className="btn btn-primary animated fadeInLeft">Contact Us</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="carousel-item" style={{ backgroundImage: 'url(img/banner/slide-3.jpg)' }}>
                        <div className="banner-caption">
                            <div className="container">
                                <div className="row">
                                    <div className="col-md-7">
                                        <div className="hero-text">
                                            <h6 className="animated fadeInRight">Consetetur Adipiscing</h6>
                                            <h1 className="animated fadeInRight">Soft &amp; Pure Spa Salon</h1>
                                            <p className="animated fadeInRight">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt ullamcorper magna, in tincidunt ex auctor et.</p>
                                            <a href="contact-us.html" className="btn btn-primary animated fadeInRight">Contact Us</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ol className="carousel-indicators">
                        <li data-target="#banner" data-slide-to={0} className="active" />
                        <li data-target="#banner" data-slide-to={1} />
                        <li data-target="#banner" data-slide-to={2} />
                    </ol>
                </div>
            </section>
        </>
    )
}


function HomeServices() {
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
                        <div className="col-md-4">
                            <div className="service-item wow fadeIn">
                                <div className="thumb">
                                    <a href="service-single.html"><img src="img/services/1.jpg" alt /></a>
                                </div>
                                <div className="service-info text-center">
                                    <h3><a href="service-single.html">Herbal Spa</a></h3>
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</p>
                                    <a href="service-single.html" className="btn btn-default">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item wow fadeIn">
                                <div className="thumb">
                                    <a href="service-single.html"><img src="img/services/2.jpg" alt /></a>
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
                                    <a href="service-single.html"><img src="img/services/3.jpg" alt /></a>
                                </div>
                                <div className="service-info text-center">
                                    <h3><a href="service-single.html">Body Message</a></h3>
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</p>
                                    <a href="service-single.html" className="btn btn-default">Read More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12 text-center">
                            <a href="services.html" className="btn btn-primary">All Services</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

function HomeChooseUs() {
    return (
        <>
            <section className="section-spacing inverse-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12 col-md-6">
                            <div className="img-block wow fadeIn">
                                <img src="img/why-choose/1.jpg" alt />
                                <div className="play-button">
                                    <a href="#" data-toggle="modal" data-target="#video-modal"><i className="fa fa-play" /></a>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 col-md-6">
                            <div className="text-block wow fadeIn">
                                <h2>Why Choose us?</h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                                <ul>
                                    <li>Created from natural herbs</li>
                                    <li>100% safe for your skin</li>
                                    <li>Unique from other spa treatments</li>
                                    <li>Created by medical professionals of spa lab</li>
                                    <li>Special gifts &amp; offers for you</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

function HomePricing() {
    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Cheapest pricing plan</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="pricing-table wow fadeIn">
                                <div className="thumb">
                                    <img src="img/pricing/1.jpg" alt />
                                </div>
                                <div className="pricing-info text-center">
                                    <h3>Basic</h3>
                                    <ul>
                                        <li>Nail Cutting</li>
                                        <li>Hair Coloring</li>
                                        <li>Spa Therapy</li>
                                        <li>Body massage</li>
                                        <li>Manicure</li>
                                    </ul>
                                    <h2><sub>$</sub>29.00</h2>
                                    <a href="contact-us.html" className="btn btn-default">Contact Us</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="pricing-table wow fadeIn">
                                <div className="thumb">
                                    <img src="img/pricing/2.jpg" alt />
                                </div>
                                <div className="pricing-info text-center">
                                    <h3>Medium</h3>
                                    <ul>
                                        <li>Nail Cutting</li>
                                        <li>Hair Coloring</li>
                                        <li>Spa Therapy</li>
                                        <li>Body massage</li>
                                        <li>Manicure</li>
                                    </ul>
                                    <h2><sub>$</sub>39.00</h2>
                                    <a href="contact-us.html" className="btn btn-default">Contact Us</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="pricing-table wow fadeIn">
                                <div className="thumb">
                                    <img src="img/pricing/3.jpg" alt />
                                </div>
                                <div className="pricing-info text-center">
                                    <h3>Ultimate</h3>
                                    <ul>
                                        <li>Nail Cutting</li>
                                        <li>Hair Coloring</li>
                                        <li>Spa Therapy</li>
                                        <li>Body massage</li>
                                        <li>Manicure</li>
                                    </ul>
                                    <h2><sub>$</sub>49.00</h2>
                                    <a href="contact-us.html" className="btn btn-default">Contact Us</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


function HomeGallery() {
    return (
        <>
            <section className="section-spacing inverse-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Our gallery</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/1.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/1.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Skin Care</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/2.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/2.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Skin Care</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/3.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/3.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Skin Care</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/4.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/4.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Body Message</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/5.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/5.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Body Message</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4">
                            <div className="gallery-item wow fadeIn">
                                <a href="img/gallery/6.jpg" className="venobox" data-gall="gallery">
                                    <img src="img/gallery/6.jpg" alt />
                                    <div className="gallery-caption text-center">
                                        <i className="fa fa-heart-o" />
                                        <p>127 Likes</p>
                                        <h3>Body Message</h3>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


function HomeFacts() {
    return (
        <>
            <section className="section-spacing">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <div className="fun-fact-img wow fadeIn">
                                <img className="tilt-img" src="img/fun-facts/1.png" alt />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="row">
                                <div className="col-xs-6 col-sm-6 col-md-6 text-center">
                                    <div className="features-info">
                                        <span className="counter">800</span>
                                        <h3>Clients</h3>
                                    </div>
                                </div>
                                <div className="col-xs-6 col-sm-6 col-md-6 text-center">
                                    <div className="features-info">
                                        <span className="counter">50</span>
                                        <h3>Therapists</h3>
                                    </div>
                                </div>
                                <div className="col-xs-6 col-sm-6 col-md-6 text-center">
                                    <div className="features-info">
                                        <span className="counter">35</span>
                                        <h3>Procedures</h3>
                                    </div>
                                </div>
                                <div className="col-xs-6 col-sm-6 col-md-6 text-center">
                                    <div className="features-info">
                                        <span className="counter">890</span>
                                        <h3>Treatments</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


function HomeTestimonial() {
    return (
        <>
            <section className="section-spacing inverse-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center">
                                <h2><span>Happy Clients</span></h2>
                                <p>Our product is fully personalized and well balanced for all age of customers or adults. We maintain the standards by lorem ipsum and certified by dolor set amet.</p>
                            </div>
                        </div>
                    </div>
                    <div className="owl-carousel testimonial-carousel">
                        <div className="testimonial-list">
                            <div className="author-comment">
                                <div className="quote">
                                    <i className="fa fa-quote-left" />
                                </div>
                                <p>Dummy text is text that is used in the publishing industry or by web designers to occupy the space which will later be filled with ‘real’ content. This is required when, for example, the final text is not yet available.</p>
                            </div>
                            <div className="author-info">
                                <div className="author_thumb">
                                    <img src="img/testimonials/1.png" alt />
                                </div>
                                <div className="author-meta">
                                    <span className="author-name">David Warner</span>
                                    <span className="designation"><em>Envato Customer</em></span>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-list">
                            <div className="author-comment">
                                <div className="quote">
                                    <i className="fa fa-quote-left" />
                                </div>
                                <p>Dummy text is text that is used in the publishing industry or by web designers to occupy the space which will later be filled with ‘real’ content. This is required when, for example, the final text is not yet available.</p>
                            </div>
                            <div className="author-info">
                                <div className="author_thumb">
                                    <img src="img/testimonials/2.png" alt />
                                </div>
                                <div className="author-meta">
                                    <span className="author-name">Alex Smith</span>
                                    <span className="designation"><em>Envato Customer</em></span>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-list">
                            <div className="author-comment">
                                <div className="quote">
                                    <i className="fa fa-quote-left" />
                                </div>
                                <p>Dummy text is text that is used in the publishing industry or by web designers to occupy the space which will later be filled with ‘real’ content. This is required when, for example, the final text is not yet available.</p>
                            </div>
                            <div className="author-info">
                                <div className="author_thumb">
                                    <img src="img/testimonials/3.png" alt />
                                </div>
                                <div className="author-meta">
                                    <span className="author-name">David Warner</span>
                                    <span className="designation"><em>Envato Customer</em></span>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-list">
                            <div className="author-comment">
                                <div className="quote">
                                    <i className="fa fa-quote-left" />
                                </div>
                                <p>Dummy text is text that is used in the publishing industry or by web designers to occupy the space which will later be filled with ‘real’ content. This is required when, for example, the final text is not yet available.</p>
                            </div>
                            <div className="author-info">
                                <div className="author_thumb">
                                    <img src="img/testimonials/1.png" alt />
                                </div>
                                <div className="author-meta">
                                    <span className="author-name">Alex Smith</span>
                                    <span className="designation"><em>Envato Customer</em></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


export default Home
