
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [stock, setStock] = useState("");

  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const [editIndex, setEditIndex] = useState(null);

  // Save products in local storage whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add or Update Product
  function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      name,
      price,
      description,
      ingredients,
      stock
    };

    if (editIndex === null) {
      setProducts([...products, newProduct]);
    } else {
      const updatedProducts = [...products];
      updatedProducts[editIndex] = newProduct;
      setProducts(updatedProducts);
      setEditIndex(null);
    }

    setName("");
    setPrice("");
    setDescription("");
    setIngredients("");
    setStock("");
  }

  // Delete Product
  function deleteProduct(index) {
    const updatedProducts = products.filter(
      (product, i) => i !== index
    );

    setProducts(updatedProducts);
  }

  // Edit Product
  function editProduct(index) {
    const product = products[index];

    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setIngredients(product.ingredients);
    setStock(product.stock);

    setEditIndex(index);
  }

  return (
    <div className="container">

      <h1>Seller Dashboard</h1>

      <form onSubmit={handleSubmit}>

        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <textarea
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <button type="submit">
          {editIndex === null ? "Add Product" : "Update Product"}
        </button>

      </form>

      <h2>Product List</h2>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Ingredients</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {products.map((product, index) => (

            <tr key={index}>
              <td>{product.name}</td>
              <td>₹{product.price}</td>
              <td>{product.description}</td>
              <td>{product.ingredients}</td>
              <td>{product.stock}</td>

              <td>
                <button onClick={() => editProduct(index)}>
                  Edit
                </button>

                <button onClick={() => deleteProduct(index)}>
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;
