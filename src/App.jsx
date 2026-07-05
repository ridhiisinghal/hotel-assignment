import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home";
import HotelDetail from "./detail";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}></Route>

<Route path="/hotel/:id" element={<HotelDetail/>}></Route>

</Routes>

</BrowserRouter>

)

}

export default App;