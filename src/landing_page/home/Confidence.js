import React from 'react';
function Confidence () {
    return ( <div className='container p-5 mb-5'>
        <div className='row'>
            <div className='col-6'>
               <h1 className='mt-5 mb-5 fs-2'>Trust with confidence</h1>
               <h3 className='fs-4'>Customer-first always</h3>
               <p className='fs-10'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
               <h3 className='fs-4'>No spam or gimmicks</h3>
               <p className='fs-10'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
               <h3 className='fs-4'>The Zerodha universe</h3>
               <p className='fs-10'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
               <h3 className='fs-4'>Do better with money</h3>
               <p className='mb-5 fs-10'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>


            </div>
            <div className='col-6'>
            <img src='/images/ecosystem.png' style={{width:"100%"}}/>
            </div>
            { <img src='/images/pressLogos.png' style={{width:"70%"}} className='row text-center'/>
}</div>
        
  </div> );
}

export default Confidence;