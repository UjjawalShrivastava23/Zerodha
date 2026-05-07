import React from 'react';
import Hero from './Hero';
import Confidence from './Confidence'
import Pricing from './Pricing'; 
import Education from './Education';
import Navbar from '../Navbar';
import Openacc from '../Openacc';
import Footer from '../Footer';


function Homepage() {
    return ( 
        <>
        <Navbar></Navbar>
        <Hero></Hero>
        <Confidence></Confidence>
        <Pricing></Pricing>
        <Education></Education>
        <Openacc></Openacc>
        <Footer></Footer>

        </>
     );
}

export default Homepage ;