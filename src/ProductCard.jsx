import React from "react";

const ProductCard = (props) => {
  const { title, price, description, image, children } = props;

  return (
    <div className="product-card">
      <img src={image} alt="product" className="product-image" />

      <h2 className="product-title">{title}</h2>

      <p className="product-price">{price}</p>

      <p className="product-description">{description}</p>

      <button className="product-button">
        {children}
      </button>
    </div>
  );
};

// Default Props
ProductCard.defaultProps = {
  title: "Product Name",
  price: "$0",
  description: "No description available",
  image: "https://via.placeholder.com/150"
};

export default ProductCard;