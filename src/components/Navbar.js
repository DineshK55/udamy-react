function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="navbar_s1">
          <h1 className="navbar__s1__title">Udemy</h1>
        </div>

        <div className="navbar__s2">
          <i
            className="fa-solid fa-magnifying-glass"
            style={{ color: "#63E6BE" }}
          ></i>
          <input placeholder="Search for anything" />
        </div>

        <div className="navbar_s3">
          <p className="course">Trending Courses</p>

          <div className="mylearning">
            <p>My Learning</p>
            <div className="mylearning__popup">
              <p>You did not purchase anything yet</p>
            </div>
          </div>

          <i className="fa-solid fa-cart-shopping icon"></i>
          <i className="fa-solid fa-bell icon"></i>
          <i className="fa-solid fa-address-card icon"></i>
        </div>

        <div className="navbar__s4">
          <i className="fa-solid fa-list"></i>
        </div>
      </div>

      <div className="categories">
        <p>Development</p>
        <p>Business</p>
        <p>IT & Software</p>
        <p>Personal Development</p>
        <p>Design</p>
        <p>Marketing</p>
      </div>
    </>
  );
}

export default Navbar;