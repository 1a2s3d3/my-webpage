import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../bootstrap.css";
import "../main.css";
import "../style.css";

function Menu() {
  const navigate = useNavigate();

  const phones = [
    { img: "/shopping.webp", link: "/phone/phone1" },
    { img: "/smalsov.jpg", link: "/phone/phone2" },
    { img: "/images.jpg", link: "/phone/phone3" },
    { img: "/shop.webp", link: "/phone/phone4" },
  ];

  const [index, setIndex] = useState(0);

  const nextPhone = () => setIndex((prev) => (prev + 1) % phones.length);
  const prevPhone = () => setIndex((prev) => (prev - 1 + phones.length) % phones.length);

  const goHome = () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  const goMenu = () => document.getElementById("options")?.scrollIntoView({ behavior: "smooth" });

  const signOut = () => {
    // optional: clear login info
    // localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="Logo">
          <img src="/download.jpg" title="Logo" alt="Logo" />
        </div>

        <ul className="navbar-nav">
          <li className="nav-item">
            <button type="button" className="nav-link active btn btn-link" onClick={goHome}>
              Home
            </button>
          </li>

          <li className="nav-item">
            <button type="button" className="nav-link active btn btn-link" onClick={goMenu}>
              Menu
            </button>
          </li>

          <li className="nav-item">
            <Link className="nav-link active" to="/about">
              About
            </Link>
          </li>

          <li className="nav-item">
            <button type="button" className="nav-link active btn btn-link" onClick={signOut}>
              Sign Out
            </button>
          </li>
        </ul>
      </nav>

      <div id="home" className="home">
        <h1>Welcome to Opec.</h1>
        <h1 className="bod">Here we've got the best quality and affordable phones.</h1>
        <h2>Select the phone you want to buy below.</h2>
      </div>

      <div id="options" className="options">
        <img src={phones[index].img} alt="Phone" style={{ width: "300px", margin: "20px" }} />

        <div>
          <Link to={phones[index].link}>Click me to purchase the phone</Link>
        </div>

        <button onClick={prevPhone}>⬅ Previous Phone</button>
        <button onClick={nextPhone}>Next Phone ➡</button>
      </div>

      <div className="about">
        <h1>About Opec Phones</h1>
      </div>

      <div className="about-history">
        <h2>
          Opec Phones is a trusted mobile phone store dedicated to providing high-quality and affordable smartphones to
          customers across Nigeria.
          <address>
            Lagos State Nigeria, Surulere, Okunwonla NB 3. Contact: 09029834056
          </address>
        </h2>
      </div>
    </>
  );
}

export default Menu;
