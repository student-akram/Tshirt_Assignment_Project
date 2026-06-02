import API from "../services/api";

function ProductCard({
  product,
  fetchProducts
}) {

  const buyLarge = async () => {

    await API.put(
      `/products/${product._id}/buy-large`
    );

    fetchProducts();
  };

  const buyMedium = async () => {

    await API.put(
      `/products/${product._id}/buy-medium`
    );

    fetchProducts();
  };

  const buySmall = async () => {

    await API.put(
      `/products/${product._id}/buy-small`
    );

    fetchProducts();
  };

  return (

    <div className="product-card">

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <h4>₹ {product.price}</h4>

      <div className="stock-row">
  <button onClick={buyLarge}>
    Buy Large
  </button>

  <span>
    Stock: {product.largeQty}
  </span>
</div>

<div className="stock-row">
  <button onClick={buyMedium}>
    Buy Medium
  </button>

  <span>
    Stock: {product.mediumQty}
  </span>
</div>

<div className="stock-row">
  <button onClick={buySmall}>
    Buy Small
  </button>

  <span>
    Stock: {product.smallQty}
  </span>
</div>

    </div>
  );
}

export default ProductCard;