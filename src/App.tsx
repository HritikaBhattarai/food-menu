import FoodCard from "./components/FoodCard"

import "./App.css"


// Store food information in an array of objects
const foods = [
  {
    name: "Burger",
    price: 250,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    available: true
  },
  {
    name: "Pizza",
    price: 500,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    available: true
  },
  {
    name: "French Fries",
    price: 150,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
    available: false
  }
]

function App() {
  return (
    <div className="menu-container">

      <h1>Our Food Menu</h1>
      <p className="subtitle">Choose your favourite food!</p>

      <div className="food-list">

        {/* Loop through the foods array */}
        {foods.map((food, index) => (
          <FoodCard
            key={index}
            name={food.name}
            price={food.price}
            image={food.image}
            available={food.available}
          />
        ))}

      </div>
    </div>
  )
}

export default App
