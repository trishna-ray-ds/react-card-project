import React from "react";

const Card = () => {
  return (
    <div className="card card1">

      <img
        src="https://avatars.githubusercontent.com/u/260585729?v=4"
        alt="profile_pic"
      />

      <div className="overlay">
       <div className="content">
        <div className="name-row">

            <h2>Trishna Ray</h2>
            <span className="verify">✔</span>

          </div>

          <p>
            

            ⚛️ React • UI Design • JavaScript

          </p>

          <div className="bottom-row">
            <div className="stats">

              <span>👤 500</span>

              <span>📷 9</span>

            </div>
            <button>Follow</button>
            </div>

        </div>
      </div>

    </div>
  );
};

export default Card;