import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import AllCertificates from './AllCertificates';
// import PersonRecommandations from './PersonRecommandations';

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};

const SliderCertificate = () => {
  return (
    <Carousel
    additionalTransfrom={0}
    arrows={true}
    autoPlay={true}
    autoPlaySpeed={5000}
    centerMode={false}
    infinite
    responsive={responsive}
    itemClass='item'>
      {/* AllCertificates */}
      <AllCertificates image="/images/ssc.jpg" name="SSC TRANSCRIPT" talk='Secondary School Certificate in 2017' />
      <AllCertificates image="/images/hsc.jpg" name="HSC TRANSCRIPT" talk='Higher Secondary Certificate in 2019' />
      <AllCertificates image="/images/BRAC.png" name="BSc in CSE" talk='Will be done withing next two months In Shaa Allah.' />
      <AllCertificates image="/images/thesiscover.png" name="Autism Detection Using Deep Learning" talk='Will be done withing next two months In Shaa Allah.' />
      
      
</Carousel>
  )
}

export default SliderCertificate