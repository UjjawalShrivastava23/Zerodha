import React from 'react';
import Navbar from '../Navbar'
import Hero from './Hero';
import Leftsection from './Leftsection';
import Rightsection from './Rightsection';
import Universe from './Universe';

function Productspage () {
    return ( 
        <>
        <Navbar></Navbar>
        <Hero></Hero>
        <Leftsection></Leftsection>
        <Rightsection></Rightsection>
        <Universe></Universe>
        </>
     );
}

export default Productspage;