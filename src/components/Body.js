import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

function Body() {
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []); 

  const fetchData = async () => {
    try {
      const swiggyApiUrl =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING";
      const proxyUrl = "https://api.allorigins.win/raw?url=";
      const response = await fetch(proxyUrl + encodeURIComponent(swiggyApiUrl));

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();

      // **THE NEW FIX: Iterate and find the restaurant list dynamically** 👨‍💻
      // Swiggy's API structure is inconsistent. We need to loop through the cards
      // to find the one that actually contains the restaurant data.
      let restaurantData = null;
      for (const card of json?.data?.cards) {
        // We are looking for the data in a specific nested structure.
        // This path might change, but it's the most common one.
        const restaurants = card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
        if (restaurants) {
          restaurantData = restaurants;
          break; // Found the restaurant list, so we can stop looping.
        }
      }

      if (restaurantData) {
        setAllRestaurants(restaurantData);
        setFilteredRestaurants(restaurantData);
      } else {
        // This error will now trigger if the loop completes without finding any data.
        console.error("Could not find restaurant data in any of the cards.");
      }
    } catch (error) {
      console.error("Failed to fetch or parse data: ", error);
    }
  };

  // Conditional Rendering (Shimmer UI)
  if (allRestaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            onClick={() => {
              const filteredList = allRestaurants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilteredRestaurants(filteredList);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = allRestaurants.filter(
              (res) => res.info.avgRating > 4.3
            );
            setFilteredRestaurants(filteredList);
          }}
        >
          Top-Rated Restaurants
        </button>
      </div>

      <div className="res-container">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default Body;