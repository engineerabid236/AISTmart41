import React from 'react';

const Carousel = () => {
    return (
        <div>
            <div className="carousel w-full">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src="https://img.lazcdn.com/us/domino/29ed2f40-e6c8-4834-a0b7-8f8b64537d26_BD-1976-688.jpg_2200x2200q80.jpg_.avif"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src="https://img.lazcdn.com/us/lazgcp/49f8f02c-f07f-48a3-b709-aadbf1919ba7_BD-1188-400.png_1200x1200q80.png_.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src= "https://img.lazcdn.com/us/domino/b68bfc8d-043e-453a-89ee-1d1208be8113_BD-1976-688.jpg_2200x2200q80.jpg_.avif"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      src= "https://img.lazcdn.com/us/domino/9c6f0a55-e2b7-4b3c-b257-722e76cd37d1_BD-1976-688.jpg_2200x2200q80.jpg_.avif"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
</div>
        </div>
    );
};

export default Carousel;