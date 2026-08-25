import { useParams } from "react-router-dom";
import influencers from "./data/influencers";

const Craetorpage = () => {
  const selecetdprice=50000;

  const { creatorId } = useParams();
  const creator = influencers.find((i) => i.id === Number(creatorId));

  const headerStats = [
    {
      id: 1,
      title: "Followers",
      value: creator.followers,
    },
    {
      id: 2,
      title: "Avg. Reels View",
      value: creator.followers,
    },
    {
      id: 3,
      title: "Engagement Rate",
      value: creator.followers,
    },
    {
      id: 4,
      title: "Response Time",
      value: creator.followers,
    },
    {
      id: 5,
      title: "Campaigns",
      value: creator.followers,
    },
    {
      id: 6,
      title: "Rating",
      value: creator.followers,
    }
  ]

  const packages=[
    {
      id:1,
      title:"Basic",
      description:"A single deliverable to test the waters.",
      price:25000,
      reels:1,
      story:1,
      shorts:"x",
      delivery:"5 days",
      revision:1,
      right:"yes",
      sorceFile:"no",
      usersRight:"1 month",
      btnText:"Hire Basic"
    },
    {
      id:2,
      title:"Standard",
      description:"Our most popular multi-platform bundle.",
      price:50000,
      reels:2,
      story:3,
      shorts:1,
      delivery:"4 days",
      revision:3,
      right:"yes",
      sorceFile:"yes",
      usersRight:"3 month",
      btnText:"Hire Standard"
    },
    {
      id:3,
      title:"Premium",
      description:"A full campaign with maximum reach.",
      price:120000,
      reels:4,
      story:6,
      shorts:2,
      delivery:"3 days",
      revision:"Unlimited",
      right:"yes",
      sorceFile:"yes",
      usersRight:"12 month",
      btnText:"Hire Premium"
    }
    
  ]

  const aboutCards=[
    {
      id:1,
      title:"Experience",
      primary:[creator.experience]
    },
    {
      id:2,
      title:"Languages",
      primary:creator.language
    },
    {
      id:3,
      title:"Location",
      primary:[creator.city]
    },
    {
      id:4,
      title:"Content Style",
      primary:creator.contentStyle
    }
  ]

  const services=[
    {
      id:1,
      title:'instagram reel',
      price:2500
    },
    {
      id:1,
      title:'Instagram Story',
      price:2500
    },
    {
      id:1,
      title:'UGC Content',
      price:2500
    },
    {
      id:2,
      title:'Product Photography',
      price:2500
    },
    {
      id:3,
      title:'Brand Ambassador',
      price:2500
    },
    {
      id:4,
      title:'Live Session',
      price:2500
    },
    {
      id:5,
      title:'YouTube Video',
      price:2500
    },
    {
      id:6,
      title:'Event Appearance',
      price:2500
    },
    
  ]

  const reviews=[
    {
      id:1,
      brand:"Mama Earth",
      campaign:"Skincare Launch",  
      reviewText:"Aanya delivered ahead of schedule and the reel outperformed our benchmarks by 3x. Communication was flawless throughout.",
      starts:4
    },
    {
      id:2,
      brand:"Boat",
      campaign:"Product Reveal",  
      reviewText:"Aanya delivered ahead of schedule and the reel outperformed our benchmarks by 3x. Communication was flawless throughout.",
      starts:4
    },
    {
      id:3,
      brand:"Mama Earth",
      campaign:"Skincare Launch",  
      reviewText:"Aanya delivered ahead of schedule and the reel outperformed our benchmarks by 3x. Communication was flawless throughout.",
      starts:4
    },
    {
      id:4,
      brand:"Mama Earth",
      campaign:"Skincare Launch",  
      reviewText:"Aanya delivered ahead of schedule and the reel outperformed our benchmarks by 3x. Communication was flawless throughout.",
      starts:4
    },
  ]

  const similarCreators=[
    {
      id:1,
      name:"Ayush",
      rating:4.5,
      categories:['gaming','lifestyle'],
      followers:400000
    },
    {
      id:2,
      name:"om",
      rating:4.5,
      categories:['gaming','lifestyle'],
      followers:300000
    },
    {
      id:3,
      name:"soham",
      rating:4.5,
      categories:['gaming','lifestyle'],
      followers:300000
    },
  ]


  return (
    <div className="influencer-profile-page">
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
      <main>
        <div className="ipp-header">
          <div className="ipp-background-img"></div>
          <div>
            <div className="header-flex">
              <div className="influencer-profile-img"></div>
              <div className="ipp-basic-info">
                <h1>{creator.name}</h1>
                <h2>{creator.city}</h2>
                <div className="influencer-categories">
                  {creator.categories.map((c) => {
                    return <div>{c}</div>
                  })}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="ipp-header-stats">
              {headerStats.map((stat) => {
                return <div key={stat.id} className="header-stat-card">
                  <div className="stat-icon"></div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
              })}
            </div>
            <div className="header-buttons">
              <button id="hire-button">Hire Creator</button>
              <button>Save Creator</button>
            </div>
          </div>
        </div>
        <div className="ipp-main-content-container">
          <div className="ipp-main-content">
            <div className="main-package-section">
              <h2>Packages</h2>
              <p className="main-package-card-sec-text">Transparent pricing for every campaign size. Pick a package or build a custom brief.</p>
              <div className="packages-grid">
                {
                  packages.map((p)=>{
                    return <div className="main-packages-cards" key={p.id}>
                      <h3>{p.title}</h3>
                      <p className="main-package-card-sec-text">{p.description}</p>
                      <h1>₹{p.price}</h1>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Instagram Reel</p><p>{p.reels}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Instagram Story</p><p>{p.story}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">YouTube Shorts</p><p>{p.shorts}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Delivery Time</p><p>{p.delivery}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Revisions</p><p>{p.revision}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Commercial Rights</p><p>{p.right}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Source Files</p><p>{p.sorceFile}</p></div>
                      <div className="main-package-card-flex"><p className="main-package-card-sec-text">Usage Rights</p><p>{p.usersRight}</p></div>
                      <button className="main-package-card-button">{p.btnText}</button>
                    </div>
                  })
                }
              </div>
            </div>

            <div className="portfolio-section">
              <h2>Portfolio</h2>
              <p className="portfolio-sec-text">A selection of past collaborations and their performance.</p>
              <div className="portfolio-categories-container">
                <div className="portfolio-category selected">All</div>
                {creator.categories.map((category)=>{
                  return <div className="portfolio-category" key={category}>{category}</div>
                })}
              </div>
              <div className="portfolio-campaigns">
                {creator.portfolio.map((campaign)=>{
                  return <div key={campaign.id} className="campaign-container">
                    <div className="campaign-img"></div>
                    <div className="campaign-info">
                      <p className="campaign-primary-text">{campaign.brand}</p>
                      <p className="campaign-sec-text">{campaign.title}</p>
                      <div className="campagin-flex">
                        <p className="campaign-sec-text">{campaign.views/1000}k</p>
                        <p className="campaign-sec-text">{campaign.likes/1000}k</p>
                      </div>
                      
                    </div>
                    
                  </div>
                })}
              </div>
              
            </div>


            <div className="about-section">
              <h2>About</h2>
              <div className="about-container">
                <p className="about-description">{creator.about}</p>
                <div className="about-cards-container">
                {aboutCards.map((cards)=>{
                  return <div className="about-card" key={cards.id}>
                    <p className="about-sec-text">{cards.title}</p>
                    <p>{cards.primary.join(", ")}</p>
                  </div>
                })}
                </div>
                <hr />
                <p>Brands worked with</p>
                <div className="brands-tag-container">
                  {creator.portfolio.map((campaign)=><div className="brands-tag">{campaign.brand}</div>)}
                </div>
                
              </div>
              
            </div>

            <div className="services-section">
              <h2>Services Offered</h2>
              <p className="service-sec-text">Mix and match services to build the perfect campaign.</p>
              <div className="service-cards-container">
                {services.map((service)=>{
                  return <div key={service.id} className="service-card">
                    <p>{service.title}</p>
                    <div className="service-card-flex">
                      <p className="service-sec-text">from</p>
                      <p>{service.price}</p>
                    </div>
                    
                  </div>
                })}
              </div>
            </div>


            <div className="review-section">
              <h2>Reveiws</h2>
              <p>What brands say after working with Aanya.</p>
              <div className="reviews-container">
                <div className="review-rating-card">
                  <h1>4.9</h1>
                  <p>*****</p>
                  <p>Based on 128 verified collaborations</p>
                </div>
                <div className="review-cards-container">
                  {
                  reviews.map((review)=>{
                    return <div key={review.id}  className="review-card">
                      <div className="review-flex">
                        <div className="profile-photo"></div>
                        <div className="review-column-flex">
                          <h3>{review.brand}</h3>
                          <p>{review.campaign}</p>
                        </div>
                      </div>
                      <p className="review-text">{review.reviewText}</p>
                      <div className="verified-container">Verified collaboration</div>
                    </div>
                  })
                }
                </div>
                
              </div>
            </div>


            <div className="similar-ceators-section">
              <h2>Similar Creator</h2>
              <p>Other verified creators you might want to compare.</p>
              <div className="similar-creator-cards-container">
                {
                  similarCreators.map((creator)=>{
                    return <div className="similar-creator-card">
                      <div className="creator-profile"></div>
                      <div>
                        <p className="creator-name">{creator.name}</p>
                        <p className="sec-text">{creator.followers/1000}k followers</p>
                        <div className="categories-container">
                          {creator.categories.map((category)=><div className="similar-creator-card-categories">{category}</div>)}
                        </div>
                        <button>View Profile</button>
                      </div>
                    </div>
                  })
                }
              </div>
            </div>


          </div>


          <div className="package-card-container">
            <div className="package-card">
              <div className="package-card-header"><div className="package-card-header-icon"></div>Available for collaborations</div>
              <p className="package-card-sec-text">starting price</p>
              <div className="starting-price-flex">
                <h2>₹25,000</h2>
                <p className="package-card-sec-text">/ deliverable</p>
              </div>
              <div className="package-card-flex">
                <p className="package-card-sec-text">Response time</p>
                <p>{"<"} 2 hours</p>
              </div>
              <div className="package-card-flex">
                <p className="package-card-sec-text">Location</p>
                <p>Mumbai</p>
              </div>
              <div className="package-card-flex">
                <p className="package-card-sec-text">Language</p>
                <p>Hindi,Marathi</p>
              </div>
              <div className="quick-hire">
                <h4>Quick hire</h4>
                <label htmlFor="package-select">Select Package</label>
                <select name="packages" id="packages-select">
                  <option>Basic - ₹25,000</option>
                  <option>Standard - ₹55,000</option>
                  <option>Premium - ₹1,20,000</option>
                </select>
                <div><p className="package-card-sec-text">Estimated Price</p><h3>${selecetdprice}</h3></div>
                <button>Cantinue</button>
              </div>
              
              <div className="package-card-footer">Secure payments through ZYRO</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Craetorpage;