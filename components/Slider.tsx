import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import PersonRecommandations from './PersonRecommandations';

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

const Slider = () => {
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
      {/* Person Recommandations */}
      <PersonRecommandations image="/images/annajiat.jpg" name="Annajiat Alim Rasel" role="Senior Lecturer" talk='Published a paper under me and working on two more papers.' />
      <PersonRecommandations image="/images/sams.jpg" name="Sams Musa" role="Web Developer" talk='internship under me' />
      <PersonRecommandations image="/images/dd.jpg" name="David Dowland" role="Register BRACU" talk='regular student' />
      <PersonRecommandations image="/images/ashraful.jpg" name="Dr. Md. Ashraful Alam" role="Thesis Supervisor" talk='Hardworking and attentive student of mine' />

  
</Carousel>
  )
}

export default Slider