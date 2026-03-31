import React from "react";
import ProductCard from "./ProductCard";
import "./index.css";

function App() {
  return (
    <div className="product-container">

      <ProductCard
        title="Laptop"
        price="$800"
        description="High performance laptop for work and gaming."
        image="https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-2x1-1.jpg?width=1024&quality=75&crop=2:1&auto=webp"
      >
        Buy Now
      </ProductCard>

      <ProductCard
        title="Smartphone"
        price="$500"
        description="Latest smartphone with amazing features."
        image="https://images.samsung.com/is/image/samsung/assets/pk/s2602/pcd/smartphones/PF_Main-Category_Galaxy-Smartphone_176x176.png?$ORIGIN_PNG$"
      >
        Buy Now
      </ProductCard>

      <ProductCard
        title="Headphones"
        price="$120"
        description="Noise cancelling wireless headphones."
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKGPjI_RDZ--eDTbU9smFFDDBG1IES7bvWBQ&s"
      >
        Buy Now
      </ProductCard>

    </div>
  );
}

export default App;