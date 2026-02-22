import c1 from "../assets/images/c1.jpg"
import c4 from "../assets/images/c4.jpg"
import c3 from "../assets/images/c3.jpg"
import c2 from "../assets/images/c2.jpg"


function Recommended()
{
    return(



          <div class="recommended">
            <h1 class="recommended-title">Recommended For You</h1>
            <p>Pick the best fit</p>
            <div class="recommended-container">
                <div class="course-card">
                      <img src={c1} alt="c1"></img>
                     
                <p> 2025 Python Data Visualisation Masterclass</p>
                <p>Col Steel</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>499<del>1599</del></p>
                </div>
         
                <div class="course-card">
                      <img src={c4} alt="c4"></img>
                     
                <p> 2025 Web Development</p>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐⭐</p>
                <p>499<del>1000</del></p>
                </div>
                <div class="course-card">
                      <img src={c3} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                <div class="course-card">
                      <img src={c2} alt="c2"></img>
                     
                <p> 2025 Data Analutics</p>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐</p>
                 <p>1000<del>1500</del></p>
                </div>
            </div>
        </div>
    )
}


export default Recommended;