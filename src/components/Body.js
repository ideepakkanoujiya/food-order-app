import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import {useState} from "react";
// Never put hard coated Data in component folder
function Body() {

  //Local  State Variable - Super Powerful Variable

  const {listOfRestaurants} = useState();



// Normal JS variable
    // let listOfRestaurants = [ ];


  return (
    <div className="body">
      <div className="filer">
        <button className="filter-btn" onClick={()=>{
          
          // Filter Logic Here
          
          listOfRestaurants = listOfRestaurants.filter((res) => res.info.avgRating>4);
          console.log(listOfRestaurants);
          
        }
      }
        
        >Top-Rated Restaurant</button>
      </div>
      <div className="Search">Search</div>
        <div className="res-container">
            {
              listOfRestaurants.map((restaurant) => {
              return (
                <RestaurantCard key={restaurant.info.id} resData={restaurant} />
              );
  })
}

      </div>
    </div>
  );
}

export default Body;
