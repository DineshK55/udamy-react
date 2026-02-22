import twelve from "../assets/images/c3.jpg"
import one from "../assets/images/c3.jpg"
import two from "../assets/images/c2.jpg"
import three from "../assets/images/c1.jpg"
import four from "../assets/images/c1.jpg"
import five from "../assets/images/c3.jpg"
import six from "../assets/images/c1.jpg"
import seven from "../assets/images/c2.jpg"
import eight from "../assets/images/c1.jpg"
import nine from "../assets/images/c3.jpg"
import ten from "../assets/images/c3.jpg"
import eleven from "../assets/images/c2.jpg"



function Popular()
{
    return(


        <div class="popular">
            <h1 class="popular-tile">Most Popular</h1>
            <p class="popular-subtitle">Pick the most pick for you</p>
            <div class="popular-container">
                <div class="course-card">
                      <img src={twelve} alt="12"></img>
                     
                <p> 2025 Python Data Visualisation Masterclass</p>
                <p>Col Steel</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>499<del>1599</del></p>
                </div>
         
                
                <div class="course-card">
                      <img src={one} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                <div class="course-card">
                      <img src={two} alt="c2"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                
                <div class="course-card">
                      <img src={three} alt="c1"></img>
                     
                <p> 2025 Data Analutics</p>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐</p>
                 <p>1000<del>1500</del></p>
                </div>

                
                
            </div>
            <div class="popular-container">
                <div class="course-card">
                      <img src={four} alt="c1"></img>
                     
                <p> 2025 Python Data Visualisation Masterclass</p>
                <p>Col Steel</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>499<del>1599</del></p>
                </div>
         
                
                <div class="course-card">
                      <img src={five} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                <div class="course-card">
                      <img src={six} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                
                <div class="course-card">
                      <img src={seven} alt="c2"></img>
                     
                <p> 2025 Data Analutics</p>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐</p>
                 <p>1000<del>1500</del></p>
                </div>

                
                
            </div>
            <div class="popular-container">
                <div class="course-card">
                      <img src={eight} alt="c1"></img>
                     
                <p> 2025 Python Data Visualisation Masterclass</p>
                <p>Col Steel</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>499<del>1599</del></p>
                </div>
         
                
                <div class="course-card">
                      <img src={nine} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                <div class="course-card">
                      <img src={ten} alt="c3"></img>
                     
                <p> 2025 Master UI/UX Designing</p>
                <p>Col Steel</p>
                <p>3.9⭐⭐⭐</p>
                  <p>3500<del>5000</del></p>
                </div>
                
                <div class="course-card">
                      <img src={eleven} alt="c2"></img>
                     
                <p> 2025 Data Analutics</p>
                <p>Col Steel</p>
                <p>4.9⭐⭐⭐⭐</p>
                 <p>1000<del>1500</del></p>
                </div>

                
                
            </div>
           </div>
    )
}

export default Popular;