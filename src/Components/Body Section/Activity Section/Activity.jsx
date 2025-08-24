import React from 'react';
import './activity.scss';
import { BsArrowRightShort } from 'react-icons/bs';

import img1 from "../../../images/user1.avif"
import img2 from "../../../images/user2.avif"
import img3 from "../../../images/user3.avif"
import img4 from "../../../images/user4.avif"
import img5 from "../../../images/shop_img2.avif"

const Activity = () => {
  return (
    <div className="activitySection">
      <div className="heading flex">
        <h1>Recent Activity</h1>
        <button className="btn flex">
          See All
          <BsArrowRightShort className='icon' />
        </button>
      </div>

      <div className="secContainer grid">
        <div className="singleCustomer flex">
          <img src={img1} alt="Customer Img" />
          <div className="customerDetails">
            <span className="name">Olu Amos</span>
            <small>Ordered a new Plant</small>
          </div>
          <div className="duration">
            2 min ago
          </div>
        </div>

        <div className="singleCustomer flex">
          <img src={img2} alt="Customer Img" />
          <div className="customerDetails">
            <span className="name">Olu Amos</span>
            <small>Ordered a new Plant</small>
          </div>
          <div className="duration">
            2 min ago
          </div>
        </div>

        <div className="singleCustomer flex">
          <img src={img3} alt="Customer Img" />
          <div className="customerDetails">
            <span className="name">Olu Amos</span>
            <small>Ordered a new Plant</small>
          </div>
          <div className="duration">
            2 min ago
          </div>
        </div>

        <div className="singleCustomer flex">
          <img src={img4} alt="Customer Img" />
          <div className="customerDetails">
            <span className="name">Olu Amos</span>
            <small>Ordered a new Plant</small>
          </div>
          <div className="duration">
            2 min ago
          </div>
        </div>

        <div className="singleCustomer flex">
          <img src={img5} alt="Customer Img" />
          <div className="customerDetails">
            <span className="name">Olu Amos</span>
            <small>Ordered a new Plant</small>
          </div>
          <div className="duration">
            2 min ago
          </div>
        </div>

      </div>
    </div>
  )
}

export default Activity