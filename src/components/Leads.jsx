// import React, { useState } from "react";
import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import MyLogo from "../assests/Mylogo.jpg";
import "./Leads.css";

const Leads = (props) => {
  const [isWhiteBackground, setIsWhiteBackground] = useState(false);

  const handleButtonClick = () => {
    setIsWhiteBackground(!isWhiteBackground);
  };

  useEffect(() => {
    if (isWhiteBackground) {
      document.body.classList.add("darkMode");
    } else {
      document.body.classList.remove("darkMode");
    }
  }, [isWhiteBackground]);

  const [showSettings, setShowSettings] = useState(false);
  const [showschidule, setShowschidule] = useState(false);

  return (
    <div className="container">
      <header>
        <div className="logo">
          <Link to="/profile">
            <img src={MyLogo} alt="" />
          </Link>
          <h3>IT TAT</h3>
          <h3>
            <i className="bx bx-git-compare"></i>
          </h3>
        </div>

        <input type="text" placeholder="Search..." />
        <div>
          <button onClick={handleButtonClick} className="ligh_mode">
            Dark mode
          </button>

          <h3>UZ</h3>
          <h3>
            <i className="bx bx-git-compare"></i>
          </h3>
          <h3>
            <i className="bx bx-link-external"></i>
          </h3>
          <h3>
            <i className="bx bxs-bell"></i>
          </h3>
          <h3>
            Sayyorbek Klalikov <i className="bx bxs-camera"></i>
          </h3>
        </div>
      </header>

      <nav>
        <div className="lead">
          <Link className="nav-link" to="/lead">
            <i className="bx bxs-layer"></i> Leads
          </Link>
        </div>
        <div>
          <Link className="nav-link" to="/teachers">
            <i className="bx bxs-layer"></i> Teachers
          </Link>
        </div>
        <div>
          <i className="bx bxs-layer"></i> Group
        </div>
        <div>
          <Link className="nav-link" to="/students">
            <i className="bx bxs-watch"></i> Students
          </Link>
        </div>

        <div onClick={() => setShowSettings(!showSettings)}>
          <i className="bx bxs-cog"></i> Settings
        </div>
      </nav>

      {showSettings && (
        <div className="settingModal">
          <i className="bx bxs-layer">Courses</i>
          <i className="bx bxs-folder-plus">Rooms</i>
          <i className="bx bxs-dashboard">Holidays</i>
          <i className="bx bxs-watch">Archive</i>
          <i className="bx bxs-user-circle">Form</i>
          <i className="bx bx-circle-three-quarter">Students</i>
          <i className="bx bxs-watch">Forms</i>
          <i className="bx bx-menu">Whats new</i>
          <i className="bx bxs-watch">Watch</i>
          <i className="bx bxs-watch">Call log</i>
        </div>
      )}

      <div className="leadesHero">
        <div className="leadsInfo">
          <div>
            <h4>Active Tables</h4>
            <h2>30</h2>
          </div>
          <div>
            <h4>Active Student</h4>
            <h2>91</h2>
          </div>
          <div>
            <h4>Groups</h4>
            <h2>26</h2>
          </div>
          <div>
            <h4>Deptors</h4>
            <h2>64</h2>
          </div>
          <div>
            <h4>Int a treal lesson</h4>
            <h2>58</h2>
          </div>
          <div>
            <h4>Paid Durih the month</h4>
            <h2>48</h2>
          </div>
          <div>
            <h4>Left active group</h4>
            <h2>1</h2>
          </div>
          <div>
            <h4>Left active tral period</h4>
            <h2>36</h2>
          </div>
        </div>

        <div className="schidule">
          <div className="schiduleHeader">
            <div>
              <h4>Old Days</h4>
              <h4>Every days</h4>
              <button
                className="openSchidule"
                onClick={() => setShowschidule(!showschidule)}
              >
                {showschidule ? "Close" : "View All"}
              </button>
            </div>
            <h3>Schedule</h3>
            <div>
              <h4>Horizontal</h4>
            </div>
          </div>

          {showschidule && (
            <div className="dars">
              <div className="rooms">
                <div></div>
                <div>#room 1</div>
                <div>#room 2</div>
                <div>#room 3</div>
                <div>#room 4</div>
              </div>
              <div className="lessons">
                <div className="times">
                  <div>8:00</div>
                  <div>10:00</div>
                  <div>12:00</div>
                  <div>14:00</div>
                  <div>16:00</div>
                  <div>8:00</div>
                  <div>10:00</div>
                  <div>12:00</div>
                  <div>14:00</div>
                  <div>16:00</div>
                </div>
                <div className="td">
                  <div></div>
                  <div className="blue">
                    <h5>
                      Frontend <h6>Shaxzod Muradov</h6>
                    </h5>
                  </div>
                  <div></div>
                  <div></div>
                  <div className="aqua">
                    <h5>
                      Frontend <h6>Sayyorbek Xoliqov</h6>
                    </h5>
                  </div>
                </div>
                <div className="td">
                  <div></div>
                  <div className="blue">
                    <h5>
                      SMM <h6>Mohinur</h6>
                    </h5>
                  </div>
                  <div className="aqua">
                    <h5>
                      Backend <h6>G'olibjon Davronov</h6>
                    </h5>
                  </div>
                  <div></div>
                  <div></div>
                </div>
                <div className="td">
                  <div className="aqua">
                    <h5>
                      Robototexnika <h6>Islom xolmurodov</h6>
                    </h5>
                  </div>
                  <div className="green">
                    <h5>
                      Robototexnika <h6>Islomjon Xolmurodov</h6>
                    </h5>
                  </div>
                  <div></div>
                  <div className="green">
                    <h5>
                      Foundation <h6>Muhammad Muso</h6>
                    </h5>
                  </div>
                  <div className="aqua">
                    <h5>
                      Foundation <h6>Muhammad Muso</h6>
                    </h5>
                  </div>
                </div>
                <div className="td">
                  <div className="blue">
                    <h5>
                      Frontend <h6>Sayyorbek Xoliqov</h6>
                    </h5>
                  </div>
                  <div className="aqua">
                    <h5>
                      Foundation <h6>Muhammad Muso</h6>
                    </h5>
                  </div>
                  <div></div>
                  <div></div>
                  <div className="aqua">
                    <h5>
                      Grafik dizayn <h6>Nushofarin Murodova</h6>
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leads;
