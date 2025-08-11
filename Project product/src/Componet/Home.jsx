import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

// You can replace this with your own image URL
   const backgroundImageUrl = 'https://i.pinimg.com/736x/6a/d8/8a/6ad88ae2aad1f197a08731f932eb2ca2.jpg';


function Home() {
  const heroStyle = {
    backgroundImage:` url(${backgroundImageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '94vh', // Sets the height of the hero section
    color: 'white', // Text color
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  };

  return (
    <div style={heroStyle}>
      <div className="container">
        <h1 className="display-4 fw-bold">Discover Your Next Favorite Product</h1>
        <p className="lead my-4">
          Explore our curated selection of high-quality items designed to meet your every need.
        </p>
        <button className="btn btn-primary btn-lg" type="button">
          Shop Now
        </button>
      </div>
    </div>
  )
}

export default Home