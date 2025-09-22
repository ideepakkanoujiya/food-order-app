import { LOGO_URL } from "../utils/constant";
import {useState} from "react";

const Header = () => {

    // let btnName = "login";

    const [btnNameReact, setbtnNameReact] = useState("login");

    console.log("Header rendered");


  return (
    <div className="header">
      <div className="logo">
        <img
          src={LOGO_URL}
          alt="logo"
        />
      </div>
      <div>
        <div className="nav-items">
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact</li>
            <li>Cart</li>
            <button className="login"
             onClick={() => {
              // setbtnNameReact("logout");
              // console.log(btnNameReact);
              btnNameReact === "logout" ? setbtnNameReact("login") : setbtnNameReact("logout");
              }
              }>{btnNameReact}</button>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;