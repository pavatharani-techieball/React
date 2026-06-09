import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import "./Form.css";
function EditProduct() {
  const { id } =useParams();
  const navigate =useNavigate();
  const [form, setForm] =useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
    image: ""
  });
  const [loading, setLoading] =useState(true);
  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await api.get(`/products/${id}`);
        setForm({
          name: res.data.title,
          price: res.data.price,
          description: res.data.description,
          categoryId: res.data.category?.id,
          image: res.data.images?.[0]
        });
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    }
    loadProduct();
  },[id]);
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
     await api.put(`/products/${id}`, {
        title: form.name.trim(),
        price: Number(form.price),
        description: form.description.trim(),
        categoryId: Number(form.categoryId),
        images: [form.image]
      });
      navigate("/");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Update failed");
    }
  }
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }
  return (
    <div className="form-container">
      <h2>Edit Product</h2>
      <label>Name</label>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <label>Price</label>
      <input
        name="price"
        value={form.price}
        onChange={handleChange}
      />
      <label>Category ID</label>
      <input
        name="categoryId"
        value={form.categoryId}
        onChange={handleChange}
      />
      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
      />
      <label>Image URL</label>
      <input
        name="image"
        value={form.image}
        onChange={handleChange}
      />
      <img
        src={form.image}
        alt="preview"
        className="product-image"
      />
      <button onClick={handleSubmit}>
        Update
    </button>
    </div>
  );
}
export default EditProduct;