export default function Navbar(){
    return(
<nav className="navbar">
        <div className="logo">
          <img src="/uploads/ald-logo.png" alt="Website logo" />
        </div>

        <div className="nav-links">
          <a href="/home">HOME</a>
          <a href="/about" >ABOUT US</a>
          <a href="/singapore">SINGAPORE</a>
          <a href="/ourpartners">OUR PARTNERS</a>
          <a href="/contactus">CONTACT US</a>
        </div>
      </nav>
    );
}
