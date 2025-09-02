import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

function ProductPage(){
    return <>
        <Hero />
        <LeftSection 
            imageUrl="media/images/kite.png"
            productName="Kite"
            productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
            tryDemo="#"
            learnMore="#"
            googlePlayBadge="media/images/googlePlayBadge.svg"
            appStoreBadge="media/images/appstoreBadge.svg"
        />
        <RightSection 
            imageUrl="media/images/coin.png"
            productName="Console"
            productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
            learnMore="#"
        />
        <LeftSection
            imageUrl="media/images/coin.png"
            productName="Coin"
            productDescription="Invest in direct mutual funds with zero commission. Enjoy a seamless experience with our web and mobile apps."
            tryDemo="#"
            learnMore="#"
            googlePlayBadge="media/images/googlePlayBadge.svg"
            appStoreBadge="media/images/appstoreBadge.svg"
        />
        <RightSection 
            imageUrl="media/images/kiteconnect.png"
            productName="Kite Connect API"
            productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
            learnMore="#"
        />
        <LeftSection
            imageUrl="media\images\varsity.png"
            productName="Varsity mobile"
            productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
            googlePlayBadge="media/images/googlePlayBadge.svg"
            appStoreBadge="media/images/appstoreBadge.svg"
        />
        <Universe/>
    </>
}

export default ProductPage;