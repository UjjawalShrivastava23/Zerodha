import React from 'react';
import Navbar from '../Navbar'
import Hero from './Hero';
import Charges from './Charges'
import Explanation from './Explanation';

function Pricingpage() {
    return ( 
        <>
        <Navbar></Navbar>
        <Hero></Hero>
        <Charges></Charges>
        <Explanation></Explanation>
        </>
     );
}

export default Pricingpage;