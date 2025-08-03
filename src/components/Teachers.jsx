import "./Teacher.css";
import React, { useEffect, useState } from "react";
import MyLogo from "../assests/Mylogo.jpg";
import { Link } from "react-router-dom";

const Teachers = () => {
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

  const [items, setItems] = useState([
    { id: 1, name: "Shaxzod Muradov", phone: 906020441, group: "3 group" },
    { id: 2, name: "Mohinur Shodmonova", phone: 973950602, group: "1 group" },
    { id: 3, name: "Bobur", phone: 975091606, group: "0 group" },
    { id: 4, name: "Sardorbek Yorqulov", phone: 951887719, group: "0 group" },
    { id: 6, name: "Sayyorbek Xoliqov", phone: 979359707, group: "3 group" },
    { id: 7, name: "Shohrux Anarboyev", phone: 949450807, group: "6 group" },
    { id: 8, name: "Abdulaziz Rasulov", phone: 990155002, group: "0 group" },
    { id: 9, name: "Islom Xolmurodov", phone: 994456545, group: "0 group" },
    { id: 10, name: "Muhammad Muso", phone: 994494416, group: "3 group" },
    { id: 11, name: "G'olibjon Davronov", phone: 944776262, group: "4 group" },
    { id: 12, name: "Nushofarin Murodova", phone: 904746168, group: "2 group" },
  ]);

  const [showSettings, setShowSettings] = useState(false);

  // Modal ochish uchun state
  const [showAddModal, setShowAddModal] = useState(false);

  // Modal inputlari uchun state
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newGroup, setNewGroup] = useState("");

  const openAddModal = () => {
    setNewName("");
    setNewPhone("");
    setNewGroup("");
    setShowAddModal(true);
  };

  const closeAddModal = () => {
    setShowAddModal(false);
  };

  const saveNewItem = () => {
    if (!newName.trim() || !newPhone.trim() || !newGroup.trim()) {
      alert("Malumotlar to'li emas");
      return;
    }


    if (!/^\d+$/.test(newPhone.trim())) {
      alert("xatolik");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: newName.trim(),
      phone: parseInt(newPhone.trim()),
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
        <div>
          <Link className="nav-link" to="/lead">
            <i className="bx bxs-layer"></i> Leads
          </Link>
        </div>
        <div className="tech">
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

      {/* Only show when showSettings is true */}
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

      <div className="teacherCont">
        <div className="teachershead">
          <h2>Teachers</h2>
          <button className="addnew" onClick={openAddModal}>
            Add New
          </button>
        </div>
        <div className="teachers">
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

      {/* Modal for adding new teacher */}
      {showAddModal && (
        <div className="modalOverlay">
          <div className="modalContent">
            <h1>Yangi o'qituvchi qo'shish</h1>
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
                placeholder="Telefon kiriting"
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

export default Teachers;
