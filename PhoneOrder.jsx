import { Link, useParams } from "react-router-dom";
import "../bootstrap.css";
import "../main.css";
import "../style.css";

function PhoneOrder() {
  const { id } = useParams(); // phone1, phone2, phone3, phone4

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="Logo">
          <img src="/download.jpg" title="Logo" alt="" />
        </div>

        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link active" to="/menu">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link active" to="/menu">Menu</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link active" to="/about">About</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link active" to="/">Sign Out</Link>
          </li>
        </ul>
      </nav>

      <h1 className="text-center mt-4">
        Order for {id.toUpperCase()}
      </h1>

      <form className="container mt-4">
        <label className="form-label">Which phone would you like to buy</label>
        <input required className="form-control" type="text" />

        <label className="form-label mt-3">How many phones</label>
        <input required className="form-control" type="number" />

        <label className="form-label mt-3">Phone colour</label>
        <input required className="form-control" type="color" />

        <button className="btn btn-primary mt-3 w-100">Submit</button>
      </form>
    </>
  );
}

export default PhoneOrder;
