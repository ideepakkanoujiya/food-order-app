import { CDN_URL } from "../utils/constant";


const RestaurantCard = ({ resData }) => {
  const { name, cuisines, cloudinaryImageId, avgRating, deliveryTime } =
    resData.info;

  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
          className="restaurant-logo"
        src={CDN_URL
           +
          cloudinaryImageId
        }
        alt={name}
      />
      <h3>{name}</h3>
      <h5>{cuisines.join(", ")}</h5>
      <h5>{avgRating} Stars</h5>
      <h5>{deliveryTime} Minutes</h5>
    </div>
  );
};

export default RestaurantCard;