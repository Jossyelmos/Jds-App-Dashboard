import React from 'react';
import './listing.scss';
import { BsArrowRightShort } from 'react-icons/bs';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';

import img from "../../../images/product.avif";
import img1 from "../../../images/shop_img4.avif";
import img2 from "../../../images/shop_img3.avif";
import img3 from "../../../images/shop_img5.avif";
import user1 from "../../../images/user1.avif";
import user2 from "../../../images/user2.avif";
import user3 from "../../../images/user3.avif";
import user4 from "../../../images/user4.avif";

const Listing = () => {
  return (
    <div className='listingSection'>

      <div className="heading flex">
        <h1>My Listings</h1>
        <button className="btn flex">
          See All <BsArrowRightShort className='icon' />
        </button>
      </div>

      <div className="secContainer flex">
        <div className="singleItem">
          <AiFillHeart className='icon' />
          <img src={img} alt="Img-Name" />
          <h3>Annual Vince</h3>
        </div>

        <div className="singleItem">
          <AiOutlineHeart className='icon' />
          <img src={img1} alt="Img-Name" />
          <h3>Coffee Plant</h3>
        </div>

        <div className="singleItem">
          <AiOutlineHeart className='icon' />
          <img src={img2} alt="Img-Name" />
          <h3>Button Farm</h3>
        </div>

        <div className="singleItem">
          <AiFillHeart className='icon' />
          <img src={img3} alt="Img-Name" />
          <h3>Spider Plant</h3>
        </div>
      </div>

      <div className="sellers flex">
        <div className="topSellers">
          <div className="heading flex">
            <h3>Top Sellers</h3>
            <button className="btn flex">
              See All <BsArrowRightShort className='icon' />
            </button>
          </div>

          <div className="card flex">
            <div className="users">
              <img src={user1} alt="User Img" />
              <img src={user2} alt="User Img" />
              <img src={user3} alt="User Img" />
              <img src={user4} alt="User Img" />
            </div>
            <div className="cardText">
              <span>
                14.556 Plant Sold <br />
                <small>
                  21 Sellers <span className="date">7 days</span>
                </small>
              </span>
            </div>
          </div>
        </div>

        <div className="featuredSellers">
          <div className="heading flex">
            <h3>Featured Sellers</h3>
            <button className="btn flex">
              See All <BsArrowRightShort className='icon' />
            </button>
          </div>

          <div className="card flex">
            <div className="users">
              <img src={user3} alt="User Img" />
              <img src={user1} alt="User Img" />
              <img src={user4} alt="User Img" />
              <img src={user2} alt="User Img" />
            </div>
            <div className="cardText">
              <span>
                28.556 Plant Sold <br />
                <small>
                  26 Sellers <span className="date">31 days</span>
                </small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Listing