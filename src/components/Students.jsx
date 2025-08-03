import './Student.css';
// import { useState } from 'react';
import React, { useEffect, useState } from 'react';

import MyLogo from '../assests/Mylogo.jpg';
import { Link } from 'react-router-dom';

const Students = (props) => {
  const [isWhiteBackground, setIsWhiteBackground] = useState(false);
    
      const handleButtonClick = () => {
        setIsWhiteBackground(!isWhiteBackground);
      };
    
      useEffect(() => {
        if (isWhiteBackground) {
          document.body.classList.add('darkMode');
        } else {
          document.body.classList.remove('darkMode');
        }
      }, [isWhiteBackground]);
  
    return(
    
        <div className='container'>
        <header>
            <Link to="/profile"><img src={MyLogo} alt="" className='slog' /></Link>
        <div>
          <button onClick={handleButtonClick} className="ligh_mode">Dark Mode</button>

          <h3>UZ</h3>
          <h3><i class='bx bx-git-compare'></i></h3>
          <h3><i class='bx bx-link-external' ></i></h3>
          <h3><i class='bx bxs-bell'></i></h3>
          <h3>Sayyorbek Klalikov <i class='bx bxs-camera' ></i></h3>
        </div>
        </header>

        <nav>
          <div><i class='bx bxs-layer'></i> Dekabr 16:00</div>
          <div><i class='bx bxs-layer'></i> Frontend Fevral 14:00</div>
          <div><i class='bx bxs-layer'></i> Oktabr 16:00</div>
          <div><i class='bx bxs-watch'></i> Ish haqqi</div>
        </nav>


        <div className='hero'>
        <h1>Oktabr 16:00 - Frontend - Sayyorbek Xoliqov</h1>

        <div className='coursInfo'>
          <h4>Kurs: <span>Frontend</span></h4>
          <h4>O'qituvchi: <span>Sayyorbek</span></h4>
          <h4>Narx: <span>599 000 UZS</span></h4>
          <h4>Vaqt: <span>Juft-kunlar-16:00</span></h4>
          <h4>Xonalar: <span>Room83</span></h4>
          <h4>Xona sig'imi:</h4>
          <h4>Mashg'ulotlar sanasi: <span>22.10.24 - 22.05.2025</span></h4>

          <select>
            <option value="en">A-Z bo'yicha</option>
            <option value="ru">Z-A bo'yicha</option>
            <option value="uz">Number bo'yicha</option>
         </select>

          <div className='div1'>
            <span>1.</span><h3>Abdullayev Abdukarim</h3><span>97-017-23-23</span>
          </div>
          <div>
            <span>2.</span><h3>Aliqulov Rasulbek</h3><span>97-233-53-12</span>
          </div>
          <div>
            <span>3.</span><h3>Mavlonqulov To'ychi</h3><span>97-233-53-12</span>
          </div>
          <div>
            <span>4.</span><h3>Shavkatov Nusratullo</h3><span>97-233-53-12</span>
          </div>
          <div>
            <span>5.</span><h3>Shukurillayev Hamid</h3><span>97-233-53-12</span>
          </div>
          <div>
            <span>6.</span><h3>Sodiqov Adhamjon</h3><span>97-233-53-12</span>
          </div>
          <div>
            <span>7.</span><h3>Uzbekov Zarrux</h3><span>97-233-53-12</span>
          </div>
        </div>


       </div>




    </div> 
    )
}
export default Students;