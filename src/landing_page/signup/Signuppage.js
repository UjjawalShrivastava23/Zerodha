import React from 'react';
import Navbar from '../Navbar';
import Hero from './Hero';
import Investments from './Investments';
import Steps from './Steps';
import Benifits from './Benifits';
import Explore from './Explore';
import FAQs from './FAQs';

function Signuppage() {
    return ( 
        <>
        <Navbar></Navbar>
        <Hero></Hero>
        <Investments></Investments>
        <Steps></Steps>
        <Benifits></Benifits>
        <Explore></Explore>
        <FAQs></FAQs>

        </>
     );
}

export default Signuppage
;