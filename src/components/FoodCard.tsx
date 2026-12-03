// Define the types of data this component will receive
type FoodProps = {
  name: string;
  price: number;
  image: string;
  available: boolean;
};

// Create a reusable FoodCard component
function FoodCard({ name, price, image, available }: FoodProps) {
  return (
    <section className="food-card">
      {/* Displays the food image */}
      <img src={image} alt={name} />  

      {/* Display food details */}
      <h2>{name}</h2>
      <p>Price: Rs. {price}</p>

      {/* Ternary operator to check availability */}
        {available === true ? "Available" : "Sold Out"}
     
    </section>
  );
}


export default FoodCard;
