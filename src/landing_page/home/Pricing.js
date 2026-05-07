import React from 'react';
function Pricing () {
    return ( <div className='container p-5 mb-5'>
        <div className='row'>
            <div className='col-6'>
             <h3>Unbeatable Pricing</h3>
             <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
            </div>
            <div className='col-6'>
             <img src='/images/pricingEquity.svg' style={{width:"20%"}}/>
             <img src='/images/pricingEquity.svg' style={{width:"20%"}}/>
             <img src='/images/other-trades.svg' style={{width:"20%"}}/>
            </div>
        </div>
    </div> );
}

export default Pricing;