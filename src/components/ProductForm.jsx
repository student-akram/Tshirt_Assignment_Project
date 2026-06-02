import { useState } from "react";
import API from "../services/api";

function ProductForm({ fetchProducts }) {

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    largeQty: "",
    mediumQty: "",
    smallQty: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generateDescription = async () => {

    if (!formData.name) {
      alert("Enter Product Name First");
      return;
    }

    try {

      const response = await API.post(
        "/ai/generate-description",
        {
          productName: formData.name
        }
      );

      setFormData({
        ...formData,
        description: response.data.description
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/products",
        formData
      );

      fetchProducts();

      setFormData({
        name: "",
        description: "",
        price: "",
        largeQty: "",
        mediumQty: "",
        smallQty: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="form-container">

      <h2>Add T-Shirt</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <textarea
          placeholder="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <button
          type="button"
          onClick={generateDescription}
        >
          ✨ Generate Description
        </button>

        <input
          type="number"
          placeholder="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Large Quantity"
          name="largeQty"
          value={formData.largeQty}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Medium Quantity"
          name="mediumQty"
          value={formData.mediumQty}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Small Quantity"
          name="smallQty"
          value={formData.smallQty}
          onChange={handleChange}
        />

        <button type="submit">
          Add Product
        </button>

      </form>

    </div>
  );
}

export default ProductForm;