import { useParams } from "react-router-dom";
import influencers from "./data/influencers";

const Craetorpage = () => {

  const {creatorId}=useParams();
  const creator=influencers.find((i)=>i.id===Number(creatorId));
  return (<div>{creator.city} hey lil</div>);
}
 
export default Craetorpage;