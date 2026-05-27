import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/header'
import Content from '../components/Content'
import AboutUs from '../components/AboutUs'
import Banner from '../components/Banner'
import Features from '../components/Features'
import Programs from '../components/Programs'
import Carousel from '../components/Carousel'
import Launching from '../components/Launching'
import Team from '../components/Team'
import CoachesEvents from '../components/CoachesEvents'
import Footer from '../components/Footer'
import Facilities from '../components/Facilities'

const Home = () => {
    return (
        <>
            <Navbar />
            <Header />
            <Content />
            <AboutUs />
            <Banner />
            <Features />
            <Programs />
            <Carousel />
            <Launching />
            <Team />
            <Facilities />
            <CoachesEvents />
            <Footer />
        </>
    )
}

export default Home