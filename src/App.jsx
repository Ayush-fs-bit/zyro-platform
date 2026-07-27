import Craetorpage from './Creatorpage';
import Homepage from './Homepage'
import Influencerspage from './Influencerspage';
import { BrowserRouter as Router,Routes, Route } from "react-router-dom";


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/influencerspage" element={<Influencerspage/>}/>
        <Route  path='/creator/:creatorId' element={<Craetorpage />}/>
      </Routes>
    </Router>
    
  )
}

export default App
