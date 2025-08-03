import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import MyLogo from "../assests/Mylogo.jpg"; 
import './Lead.css'

const Lead = (props) => {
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

  const [items, setItems] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  // Modal uchun state lar
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newGroup, setNewGroup] = useState("");

  const openAddModal = () => {
    setShowAddModal(true);
    setNewName("");
    setNewPhone("");
    setNewGroup("");
  };

  const closeAddModal = () => {
    setShowAddModal(false);
  };

  const saveNewItem = () => {
    if (!newName.trim() || !newPhone.trim() || !newGroup.trim()) {
      alert("To'liq ma'lumot kiriting!");
      return;
    }

    // Telefon raqam raqam bo'lishi kerak
    if (isNaN(newPhone)) {
      alert("Telefon raqam faqat raqamlardan iborat bo'lishi kerak!");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: newName.trim(),
      phone: parseInt(newPhone),
      group: newGroup.trim(),
    };

    setItems([...items, newItem]);
    setShowAddModal(false);
  };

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
          <button onClick={handleButtonClick} className="ligh_mode">Dark mode</button>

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
          <i className="bx bxs-layer"></i> Leads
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

      <div className="leadCont">
        <div className="leadinp">
          <input type="text" placeholder="Seach by name or phone" />
          <input type="text" placeholder="Select" />
          <input type="text" placeholder="By coursec" />
          <input type="text" placeholder="Tags" />
          <input type="text" placeholder="Leads Sources" />
          <input type="text" placeholder="By staff" />
        </div>
        <div className="leadHero">
          <div>
            <h3>leads({items.length}/30)</h3>
            {/* Modal ochish uchun tugma */}
            <button onClick={openAddModal}>+</button>

            <div>
              <h4>Ochiq darslar uchun</h4>
              <h4>0/30</h4>
            </div>
            <div className="teachers_new">
              {items.map((item) => (
                <div key={item.id} className="teacherCard">
                  <span>
                    <strong>Ism:</strong> {item.name}
                  </span>
                  <br />
                  <span>
                    <strong>Telefon:</strong> {item.phone}
                  </span>
                  <br />
                  <span>
                    <strong>Guruh:</strong> {item.group}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3>Expectation (0/37)</h3>
            <div>
              <h4>SMM</h4>
              <h4>0/2</h4>
            </div>
            <div>
              <h4>Kursga Yozilganlar</h4>
              <h4>0/15</h4>
            </div>
            <div>
              <h4>Umumiy</h4>
              <h4>0/1</h4>
            </div>
            <div>
              <h4>Android</h4>
              <h4>0/0</h4>
            </div>
            <div>
              <h4>Frontend</h4>
              <h4>0/0</h4>
            </div>
            <div>
              <h4>Backend</h4>
              <h4>0/0</h4>
            </div>
          </div>
          <div>
            <h3>Set(0/0)</h3>
          </div>
        </div>
      </div>

      {/* Modal oynasi */}
      {showAddModal && (
        <div className="modalOverlay">
          <div className="modalContent">
            <h2>Yangi Lead qo'shish</h2>
            <label>
              Ism:
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ism kiriting"
              />
            </label>
            <label>
              Telefon:
              <input
                type="text"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Telefon raqam kiriting"
              />
            </label>
            <label>
              Guruh:
              <input
                type="text"
                value={newGroup}
                onChange={(e) => setNewGroup(e.target.value)}
                placeholder="Guruh kiriting"
              />
            </label>
            <div className="modalButtons">
              <button onClick={saveNewItem}>Save</button>
              <button onClick={closeAddModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Lead;
