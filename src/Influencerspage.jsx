import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import YoutubeIcon from "./assets/youtube.svg?react";
import InstaIcon from "./assets/instagram.svg?react";
import LocationIcon from "./assets/location.svg?react";
import influencers from "./data/influencers";

const Influencerspage = () => {


  // const influencers=[
  //   {name:"Ayush",id:1,city:"khopoli",platforms:['instagram','youtube'],categories:['food','lifestyle'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:12000},
  //   {name:"Ayush",id:2,city:"karjat",platforms:['instagram','youtube'],categories:['food','lifestyle'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:13000},
  //   {name:"Ayush",id:3,city:"thane",platforms:['instagram'],categories:['fitness','lifestyle'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:12000},
  //   {name:"Ayush",id:4,city:"thane",platforms:['instagram','youtube'],categories:['fitness','lifestyle'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:20000},
  //   {name:"Ayush",id:5,city:"mumbai",platforms:['instagram','youtube'],categories:['gaming','lifestyle'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:12000},
  //   {name:"Ayush",id:6,city:"mumbai",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator",followers:40000},
  //   {name:"Ayush",id:7,city:"kalot",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000},
  //   {name:"Ayush",id:8,city:"al",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000},
  //   {name:"Ayush",id:9,city:"asma",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000},
  //   {name:"Ayush",id:10,city:"areshan",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000},
  //   {name:"Ayush",id:11,city:"aaaaaaa",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000},
  //   {name:"Ayush",id:12,city:"kalot",platforms:['instagram','youtube'],categories:['gaming'],profileimage:'/src/assets/background.png',bio:"food and lifestyle creator absbhabahbshbhbhbhbhsbhs shbhbhdbdhsbhs bshsbhsbhsbhsbsh sbhbshsbhsbhsbshbsh",followers:40000}
  // ];

  const [locations,setLocations]=useState([]);

  const [selectedLocations,setSelectedLocations]=useState([]);

  useEffect(()=>{console.log(selectedLocations)} 
  ,[selectedLocations]);

  const [formCategories,setFormCategories]=useState([{id:"all",text:"All Categories",checked:true},
    {id:"lifestyle",text:"Lifestyle",checked:false},
    {id:"fashion",text:"Fashion",checked:false},
    {id:"food",text:"Food",checked:false},
    {id:"technology",text:"Technology",checked:false},
    {id:"fitness",text:"Fitness",checked:false},
    {id:"Travel",text:"Travel",checked:false},
    {id:"Beauty",text:"Beauty",checked:false},
    {id:"gaming",text:"Gaming",checked:false},
    {id:"education",text:"Education",checked:false}
  ]);

  const selectedCategories=formCategories.filter((c)=>c.checked === true);
  const selectedCategoriesIds=selectedCategories.map((c)=>c.id);

  useEffect(()=>{
    const cnt=selectedCategories.filter((c)=>c.checked===true);
    if(cnt.length===0){
      setFormCategories((prev) =>
      prev.map((cat) =>
        cat.id === "all" ? { ...cat, checked: true } : cat
      )
      );
    }  
  },[selectedCategories])

  const [formPlatform,setFormPlatform]=useState([
    {id:"allplatforms",text:"All Platforms",checked:true},
    {id:"instagram",text:"Instagram",checked:false},
    {id:"youtube",text:"Youtube",checked:false}
  ]);

  const selectedPlatforms=formPlatform.filter((p)=>p.checked === true);
  const selectedPlatformsIds=selectedPlatforms.map((p)=>p.id);

  useEffect(()=>{
    const cnt=selectedPlatforms.filter((p)=>p.checked===true);

    if(cnt.length===0){
      setFormPlatform((prev)=>
        prev.map((p)=>p.id==="allplatforms"?{...p,checked:true}:p)
      )
    }
  },[selectedPlatforms])

  const [minFollowers,setMinFollowers]=useState(1000);
  const [maxFollowers,setMaxFollowres]=useState(15000);

  const minAllowedFol=1000;
  const maxAllowedFol=100000;

  const minPercent = ((minFollowers -minAllowedFol)/(maxAllowedFol-minAllowedFol)*100);
  const maxPercent = ((maxFollowers-minAllowedFol)/(maxAllowedFol-minAllowedFol)*100);


  //filtering
  const locationFilteredInfluencers=locationFilter();
  const platformFilteredInfluencers=platformFilter();
  const categoryFilteredInfluencers=categoryFilter();
  const followersFilteredInfluencers=followersFilter();

  const showFollowers=followersFilteredInfluencers.length>0;
  const showLocations=locations.length>0;
  
  
  
  function handleSelectCategory(id){
    if(id ==="all" && !selectedCategoriesIds.includes("all")){
      setFormCategories((prev)=> 
      prev.map((cat)=>cat.id===id?{...cat,checked:!cat.checked}:{...cat,checked:false})
    )
    }else if(id !=="all"){
      setFormCategories((prev)=>{
        return prev.map((cat)=>(cat.id===id||(cat.id==="all"&& selectedCategoriesIds.includes("all")))?{...cat,checked:!cat.checked}:cat);
      } 
      )
    }
  }

  function handleSelectPlatform(id){
    if(id==="allplatforms" && !selectedPlatformsIds.includes('allplatforms')){
      setFormPlatform((prev)=>
        prev.map((p)=>p.id===id?{...p,checked:!p.checked}:{...p,checked:false})
      )
    }else if(id !== "allplatforms"){
      setFormPlatform((prev)=>{
        return prev.map((p)=>(p.id===id||(p.id==="allplatforms"&&selectedPlatformsIds.includes("allplatforms")))?{...p,checked:!p.checked}:p);
      }
    )
    }
  }

  function handleMinFollowersChange(e){
    const value=Number(e.target.value);

    if(value<maxFollowers){
      setMinFollowers(Number(value));
    }
  }

  function handleMaxFollowersChange(e){
    const value=Number(e.target.value);

    if(value>minFollowers){
      setMaxFollowres(Number(e.target.value));
    }
  }

  function handleLocationSearch(e) {
    const value = e.target.value.toLowerCase();

    if (value.trim().length === 0) {
      setLocations([]);
    } else {
      const uniqueCities = [
        ...new Set(
            influencers.filter(i =>
              i.city.toLowerCase().includes(value)
            ).map(i => i.city)
        )
      ];

      setLocations(uniqueCities);
    }
 }

 function toggleLocation(city){
  setSelectedLocations((prev)=>prev.includes(city)?prev.filter(c=>c !== city):[...prev,city]);
 }

 function handleUnselectCity(city){
  setSelectedLocations(prev=>prev.filter(c=>c !== city));
 }

 function locationFilter(){
  if(selectedLocations.length===0){
    return influencers;
  }
  const result=influencers.filter((i)=>selectedLocations.includes(i.city));
  return result;
 }

 function platformFilter(){
  if(selectedPlatforms.some((p)=>p.id==="allplatforms")){
    return locationFilteredInfluencers;
  }
  const result=locationFilteredInfluencers.filter((i)=>{
    return i.platforms.some((p)=>selectedPlatformsIds.includes(p));
  });

  return result;
 }

 function categoryFilter(){
  if(selectedCategories.some((c)=>c.id==="all")){
    return platformFilteredInfluencers;
  }
  const result=platformFilteredInfluencers.filter((i)=>{
    return i.categories.some((c)=>selectedCategoriesIds.includes(c));
  });

  return result;
 }
 
 function followersFilter(){
  return categoryFilteredInfluencers.filter((i)=>i.followers>minFollowers&&i.followers<maxFollowers);
 }
  

  return (
    <div className="influencers-page">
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

      <aside>
        <div className="ip-aside-header">
          <h3>Filters</h3>
          <button>Reset</button>
        </div>
       
        <div className="filtering-container">
          <div className="location-filter">
            <h4>Location</h4>
            <div className="selected-locations">
              {selectedLocations.map((c)=>{
                return <div key={c} className="selected-locations-flex">
                  <p>{c}</p><button onClick={()=>handleUnselectCity(c)}>x</button>
                </div>
              })}
            </div>
            <input type="text" placeholder="Search Location" onChange={handleLocationSearch}/>
            {showLocations && <div className="suggest-locations">
              {locations.map((city)=>
                <div key={city} className="suggested-location-container">
                  <input type="checkbox" id={city} checked={selectedLocations.includes(city)} onChange={() => toggleLocation(city)}/>
                  <label htmlFor={city}>{city}</label>
                </div>)}
            </div>}
          </div>

          <div className="categories-filter">
            <h4>categories</h4>
            {formCategories.map((cat)=>{
              return <div key={cat.id} className="checkbox-categories-container"><input type="checkbox" checked={cat.checked} id={cat.id} onChange={()=>handleSelectCategory(cat.id)}/><label htmlFor={cat.id}>{cat.text}</label></div>
            })}
          </div>
          <div className="platform-filter">
            <h4>Platform</h4>
            {formPlatform.map((plat)=>{
              return <div key={plat.id} className="platform-filter-container"><input type="checkbox" checked={plat.checked} id={plat.id} onChange={()=>handleSelectPlatform(plat.id)}/><label htmlFor={plat.id}>{plat.text}</label></div>
            })}
          </div>
          <div className="followers-filter">
            <h4>Followers Range</h4>

            <div className="range-slider">
              <div className="range-fill" style={{
                left:`${minPercent}%`,
                width:`${maxPercent-minPercent}%`
              }}></div>
              
              <input type="range"className="min-price" value={minFollowers} min="1000" max="100000" step="10" onChange={handleMinFollowersChange}/>
              <input type="range"className="max-price"   value={maxFollowers} min="1000" max="100000" step="10" onChange={handleMaxFollowersChange}/>
            </div>

            <div className="followers-filter-display-container">
              <div>{minFollowers/1000}k</div>
              <div>{maxFollowers/1000}k</div>
            </div>
            
          </div>

        

        </div>
      </aside>
      <div className="ip-main">
        {showFollowers && followersFilteredInfluencers.map((i)=>{
          return (
           <Link key={i.id} to={`/creator/${i.id}`}>
           <div className="influencer-card" >
            <div className="influencer-img"></div>
            <div className="influencer-card-content">
              <h4>{i.name}</h4>
              <div className="influencer-card-location"><div><LocationIcon className="location-icon"/></div><h5>{i.city}</h5></div>
              <div className="influencer-card-categories">{i.categories.map((c)=><p key={c}>{c}</p>)}</div>
              <p className="influencer-card-bio">{i.bio}</p>
              <div className="influencer-card-bottom">
                <div className="influencer-card-followers">
                  <h5>Followers :</h5>
                  <h5>{i.followers/1000}k</h5>
                </div>
                
                <div className="influencer-card-platforms">
                  <h5>Platforms:</h5>{i.platforms.map((p)=>
                    p==="instagram"?<div><InstaIcon key={p} className="platform-icons"/></div>:<div><YoutubeIcon key={p} className="platform-icons"/></div>
                  )}
                </div>
              </div>
              <button className="influencer-card-button">View Profile</button>
            </div>
            
           </div>
          </Link>);
        })}

        {!showFollowers && <div>No influencers found in this filter</div>}
      </div>
    </div>
    
  );
}
 
export default Influencerspage;