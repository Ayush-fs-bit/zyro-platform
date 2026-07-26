import CampainIcon from "./assets/create.svg?react";
import SearchIcon from "./assets/search.svg?react";
import ResultIcon from "./assets/graph.svg?react";
import ProfileIcon from "./assets/profile.svg?react";
import SendIcon from "./assets/send.svg?react";
import WalletIcon from "./assets/wallet.svg?react";
import MultipleuesersIcon from "./assets/multipleuser.svg?react";
import RocketIcon from "./assets/rocket.svg?react";
import ShopIcon from "./assets/shop.svg?react";
import RuppesIcon from "./assets/ruppes.svg?react";
import SecureIcon from "./assets/secure.svg?react";
import LighningIcon from "./assets/lighning.svg?react";
import LockIcon from "./assets/lock.svg?react";
import PerformanceIcon from "./assets/performance.svg?react";
import TrackingIcon from "./assets/tracking.svg?react";
import InstaIcon from "./assets/instagram.svg?react";
import LinkedinIcon from "./assets/linkedin.svg?react";
import YoutubeIcon from "./assets/youtube.svg?react";
import TwitterIcon from "./assets/twitter.svg?react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Homepage = () => {
  const [firstAnswer,setFirstAnswer]=useState(null);
  const [secondAnswer,setSecondAnswer]=useState(null);
  const [thirdAnswer,setThirdAnswer]=useState(null);
  const [fourthAnswer,setFourthAnswer]=useState(null);
  const [fifthAnswer,setFifthAnswer]=useState(null);

  function showAnswer(id){
    if(id===1){
      setFirstAnswer(!firstAnswer);
      setSecondAnswer(null);
      setThirdAnswer(null);
      setFourthAnswer(null);
      setFifthAnswer(null);
    }else if(id===2){
      setFirstAnswer(null);
      setSecondAnswer(!secondAnswer);
      setThirdAnswer(null);
      setFourthAnswer(null);
      setFifthAnswer(null);
    }else if(id===3){
      setFirstAnswer(null);
      setSecondAnswer(null);
      setThirdAnswer(!thirdAnswer);
      setFourthAnswer(null);
      setFifthAnswer(null);
    }else if(id===4){
      setFirstAnswer(null);
      setSecondAnswer(null);
      setThirdAnswer(null);
      setFourthAnswer(!fourthAnswer);
      setFifthAnswer(null);
    }else if(id===5){
      setFirstAnswer(null);
      setSecondAnswer(null);
      setThirdAnswer(null);
      setFourthAnswer(null);
      setFifthAnswer(!fifthAnswer);
    }
    console.log(firstAnswer,secondAnswer,thirdAnswer,fourthAnswer,fifthAnswer);
  }


  return ( 
    <div className="homepage">
      <div className="navbar">
        <div className="nav-left">
          <p>zyro</p>
        </div>
        <div className="nav-right">
          <p>Explore</p>
          <p>Become A Creator</p>
          <p>Log in</p>
          <p className="join-btn">Join</p>
        </div>
      </div>

      <div className="home-video">
        <div className="overlay"></div>
        <h2>Connect With Influenecers</h2>
        <h2>Grow Your Brand</h2>
        <p>
          Discover verified influencer, collaborate on campaigns,and archive real result for your brand
        </p>
        <Link to={"/influencerspage"}>Find Influencers</Link>
      </div>

      <div className="workflow">
        <div className="workflow-header">
          <h2>How It Works</h2>
          <p>Simple steps to successful collaborations</p>
        </div>
        <div className="workflow-grid">
          <div className="workflow-brands">
            <h2>For Brands</h2>
            <div className="workflow-svg-grid">
              <div className="workflow-sections">
                <CampainIcon className="workflow-icon"/>
                <h4>Create A Campain</h4>
                <p>define your campain requirements in minutes</p>
              </div>
              <div className="workflow-sections">
                <SearchIcon className="workflow-icon"/>
                <h4>Select Influencer</h4>
                <p>Browse and choose best creator for your brand</p>
              </div>
              <div className="workflow-sections">
                <ResultIcon className="workflow-icon"/>
                <h4>Get Sales And Reach</h4>
                <p>approve content and see real result</p>
              </div>
            </div>
          </div>
          <div className="workflow-influencers">
            <h2>For Influencer</h2>
            <div className="workflow-svg-grid">
              <div className="workflow-sections">
                <ProfileIcon className="workflow-icon"/>
                <h4>Create Profile</h4>
                <p>build your profile and showcase your content</p>
              </div>
              <div className="workflow-sections">
                <SendIcon className="workflow-icon" />
                <h4>Apply For Campaigns</h4>
                <p>find campaigns that match your niche</p>
              </div>
              <div className="workflow-sections">
                <WalletIcon className="workflow-icon"/>
                <h4>Get Paid</h4>
                <p>create,delivery and get paid securly</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <div className="stats">
        <div className="stats-section">
          <MultipleuesersIcon className="stats-icon" />
          <h2>500+</h2>
          <p>Active Influecers</p>
          <hr class="vertical-line"></hr>
        </div>
        <div className="stats-section">
          <ShopIcon className="stats-icon"/>
          <h2>100+</h2>
          <p>Campaings Launched</p>
          <hr class="vertical-line"></hr>
        </div>
        <div className="stats-section">
          <RuppesIcon className="stats-icon"/>
          <h2>2000+</h2>
          <p>Campaign Values</p>
          <hr class="vertical-line"></hr>
        </div>
        <div className="stats-section">
          <RocketIcon className="stats-icon"/>
          <h2>100M+</h2>
          <p>Reach Generated</p>
        </div>
      </div>

      <div className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="why-choose-us-grid">
          <div className="why-choose-us-section">
            <div className="why-choose-us-svg-container secure">
              <SecureIcon className="why-choose-us-svg"/>
            </div>
            <h3>Verified Creators</h3>
            <p>All influencers are verified manually to ensure authenticity</p>
          </div>
          <div className="why-choose-us-section">
            <div className="why-choose-us-svg-container lock">
              <LockIcon className="why-choose-us-svg"/>
            </div>
            <h3>Secure Payments</h3>
            <p>payments are held securly and released on apporval</p>
          </div>
          <div className="why-choose-us-section">
            <div className="why-choose-us-svg-container tracking">
              <TrackingIcon className="why-choose-us-svg"/>
            </div>
            <h3>Campaigns tracking</h3>
            <p>Track performance in real time with advanced analytics</p>
          </div>
          <div className="why-choose-us-section">
            <div className="why-choose-us-svg-container lighning">
              <LighningIcon className="why-choose-us-svg"/>
            </div>
            <h3>Fast Hiring</h3>
            <p>Find and hire the right craetor in just few clicks</p>
          </div>
          <div className="why-choose-us-section">
            <div className="why-choose-us-svg-container performance">
              <PerformanceIcon className="why-choose-us-svg"/>
            </div>
            <h3>Performance Analytics</h3>
            <p>Measure ROI and campaign impact with detailed reports</p>
          </div>
          
        </div>
      </div>
      
       <div className="explore">
          <h2>Explore The Marketplace</h2>
          <p>everything you need to run successful campaigns</p>
          <div className="explore-grid">
            <div className="explore-section">
              <div className="explore-img-container"></div>
              <h4>Campaigns listing</h4>
              <p>Browse active campaigns posted by brands</p>
            </div>
            <div className="explore-section">
              <div className="explore-img-container"></div>
              <h4>Influencer Profile</h4>
              <p>Check influencers stats,content and audiance insights</p>
            </div>
            <div className="explore-section">
              <div className="explore-img-container"></div>
              <h4>Campaigns Dashboard</h4>
              <p>Manage camapigns,payments and track performance</p>
            </div>  
          </div>
        </div>

        <div className="frequently-asked-questions">
          <h2>Frequently Asked Questions</h2>
          <div className="frequently-asked-quation-flex">
            <div className="frequenlty-asked-section">
              <div className="frequently-asked-question" onClick={()=>showAnswer(1)}><p>How Do Influecers Get Paid</p> <span>+</span></div>
              {firstAnswer && <div className="frequently-asked-answer">Answer</div>}
            </div>
            <div className="frequenlty-asked-section">
              <div className="frequently-asked-question" onClick={()=>showAnswer(2)}><p>How Are Craetors Verified</p> <span>+</span></div>
              {secondAnswer && <div className="frequently-asked-answer">Answer</div>}
            </div>
            <div className="frequenlty-asked-section">
              <div className="frequently-asked-question" onClick={()=>showAnswer(3)}><p>How Much Commision do you charge</p> <span>+</span></div>
              {thirdAnswer && <div className="frequently-asked-answer">Answer</div>}
            </div>
            <div className="frequenlty-asked-section">
              <div className="frequently-asked-question" onClick={()=>showAnswer(4)}><p>What Social Platforms Are Supported</p> <span>+</span></div>
              {fourthAnswer && <div className="frequently-asked-answer">Answer</div>}
            </div>
            <div className="frequenlty-asked-section">
              <div className="frequently-asked-question" onClick={()=>showAnswer(5)}><p>Can I Work With Multiple Influencers</p> <span>+</span></div>
              {fifthAnswer && <div className="frequently-asked-answer">Answer</div>}
            </div>
            
          </div>
        </div>


        <div className="get-started">
          <div className="get-started-left-flex">
            <div className="get-started-svg-container">
              <RocketIcon className="get-started-icon" />
            </div>
            <div>
              <h1>Ready To Grow Your Brand?</h1>
              <p>join hundreads of brands and creator growing together</p>
            </div>
          </div>
          <div className="button-flex">
            <button className="campagin-button">Start A Campagin</button>
            <button className="influencer-button">Join As Influencer</button>
          </div>
        </div>
        

        <footer>
          <div>
            <h2>"logo" zyro</h2>
            <p>connecting brands with creators that drive real results.</p>
            <div className="social-svg-flex">
              <div className="footer-svg-container">
                <InstaIcon className="footer-icon" />
              </div>
              <div className="footer-svg-container">
                <LinkedinIcon className="footer-icon" />
              </div>
              <div className="footer-svg-container">
                <YoutubeIcon className="footer-icon" />
              </div>
              <div className="footer-svg-container">
                <TwitterIcon className="footer-icon" />
              </div>
            </div>
          </div>
          <div className="footer-links">
            <h3>Platform</h3>
            <p>How it Works</p>
            <p>For Brands</p>
            <p>For Influencers</p>
            <p>Pricing</p>
          </div>
          <div className="footer-links">
            <h3>Resources</h3>
            <p>Blog</p>
            <p>Guide</p>
            <p>Help Center</p>
            <p>Contact Us</p>
          </div>
          <div className="footer-links">
            <h3>Company</h3>
            <p>About Us</p>
            <p>Career</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
          </div>
          <div>
            <h3>Newsletter</h3>
            <p>Get the latest updates and tips on influencer marketing</p>
            <div className="sub-flex">
              <input type="text" placeholder="Enter your email"/>
              <button>Subscribe</button>
            </div>
          </div>
        </footer>

    </div> 
    );
}
 
export default Homepage;

