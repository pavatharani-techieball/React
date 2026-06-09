import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "./Form.css";
function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    image: ""
  });
  const [error, setError] = useState("");
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }
  function validate() {
    if (!form.title.trim()) {
      return "Title is required";
    }
    if (!isNaN(form.title)) {
      return "Title must be string";
    }
    if (!form.categoryId) {
      return "Category id is required";
    }
    if (isNaN(form.categoryId)) {
      return "Category id must be number";
    }
    return "";
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    try {
      const payload = {
        title:
          form.title.trim(),
        price:
          Number(form.price) || 0,
        description:
          form.description.trim(),
        categoryId:
          Number(form.categoryId),
        images:[
          form.image ||
          "https://placehold.co/600x400"
        ]
      };
      const res =
        await api.post(
          "/products",
          payload
        );
      navigate("/", {
        state: {
          newProduct: res.data
        }
      });
    } catch (err) {
      console.log(
        err.response?.data ||
        err.message
      );
      alert("Failed to add product");
    }
  }
  return (
    <div className="form-container">
      <h2>Add Product</h2>
      <label>Title</label>
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter title"
      />
      <label>Price</label>
      <input
        type="text"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Enter price"
      />
      <label>Category Id</label>
      <input
        type="text"
        name="categoryId"
        value={form.categoryId}
        onChange={handleChange}
        placeholder="Enter category id"
      />
      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Enter description"
      />
      <label>Image urk</label>
      <input
        type="text"
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Enter image url"
      />
      {error && (
        <p>{error}</p>
      )}
      <button onClick={handleSubmit}>
        Submit
      </button>

    </div>
  );
}
export default AddProduct;