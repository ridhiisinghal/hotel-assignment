import { useState,useEffect } from "react";
import { useParams,Link } from "react-router-dom";

function HotelDetail(){

const {id}=useParams();

const [hotel,setHotel]=useState({});

useEffect(()=>{

fetch("https://demohotelsapi.pythonanywhere.com/hotels/")
.then(res=>res.json())
.then(data=>{

for(let i=0;i<data.data.length;i++){

if(data.data[i].id==id){

setHotel(data.data[i]);
}
}
});

},[])

return(

<div className="detail">

<img src={hotel.thumbnail} alt={hotel.name}/>
<h2>{hotel.name}</h2>
<p>City : {hotel.location}</p>
<p>Price : ₹ {hotel.price}</p>
<p>Rating : {hotel.rating}</p>
<p>{hotel.description}</p>
<button onClick={()=>alert("Room Reserved")}>
Book Now
</button>
<br/><br/>
<Link to="/">
<button>Home</button>
</Link>

</div>

)
}

export default HotelDetail;