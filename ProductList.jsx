import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/api";
import "./Product.css";
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("asc");
  const navigate = useNavigate();
  const location = useLocation();
  async function loadProducts() {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadProducts();
  }, []);
  useEffect(() => {
    if (location.state?.newProduct?.id) {
      setProducts((prev) => [
        location.state.newProduct,
        ...prev
      ]);
    }
  }, [location.state]);
  async function deleteProduct(id) {
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  }
  const filteredProducts = [...products]
    .filter((p) =>
      (p.title)
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((p) =>
      category
        ? p.category?.name === category
        : true
    )
    .sort((a, b) =>
      sort === "asc"
        ? (a.title).localeCompare(b.title)
        : (b.title).localeCompare(a.title)
    );
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }
  return (
    <div className="container">
      <div className="header">
        <h1>Products</h1>
        <button onClick={() => navigate("/add")}>
          Add Product
        </button>
      </div>
      <div className="filter-bar">
        <input
          type="text"
          placeholder="search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {[...new Set(products.map((p) => p.category?.name))]
            .filter(Boolean)
            .map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)} >
          <option value="asc">a-z</option>
          <option value="desc">z-a</option>
        </select>
      </div>
      <div className="grid">
        {filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img
              src={
                   p.images?.[0]
                     ? p.images[0]
                     : "https://placehold.co/600x400"
                  }
              alt={p.title}
              className="product-image"
              onError={(e) => {
                e.target.src = "https://placehold.co/600x400";
              }}
            />
            <div className="card-header">
              <h3>{p.title}</h3>
              <div className="icons">
                <span onClick={() => navigate(`/edit/${p.id}`)}>
                  ✏️
                </span>
                <span onClick={() => deleteProduct(p.id)}>
                  🗑️
                </span>
              </div>
            </div>
            <div className="info">
              <p><b>ID:</b> {p.id}</p>
              <p><b>Price:</b> ₹{p.price}</p>
              <p><b>Description:</b> {p.description}</p>
              <p><b>Category:</b> {p.category?.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ProductList;