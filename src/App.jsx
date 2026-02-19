import { useState, useEffect } from "react"
import "./App.css"

const PRICE_THRESHOLD = 10
const API_URL = "https://dummyjson.com/products"

function App() {
  const [products, setProducts] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setProducts(data.products)
    } catch (err) {
      setError(err.message)
      console.error("Error fetching products:", err)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(
    (product) => product.price >= PRICE_THRESHOLD
  )

  const handleImageClick = (thumbnail) => {
    setSelectedImage(thumbnail)
  }

  const handleModalClose = () => {
    setSelectedImage(null)
  }

  const getShippingIcon = (shippingInfo) => {
    if (shippingInfo?.toLowerCase().includes("overnight")) return "🚀"
    if (shippingInfo?.toLowerCase().includes("free")) return "✓"
    if (shippingInfo?.toLowerCase().includes("week")) return "📅"
    return "📦"
  }

  if (loading) return <div className="loading">Loading products...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="app-container">
      <header className="app-header">
        <h2>Products (Price ≥ ${PRICE_THRESHOLD})</h2>
      </header>

      <table className="products-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Shipping Info</th>
            <th>Shipping Type</th>
            <th>Return Policy</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => {
            const isFreeShipping = product.shippingInformation?.toLowerCase().includes("free")
            const shippingInfo = product.shippingInformation || "Standard Shipping"
            
            return (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.brand || "N/A"}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td className="rating">
                  <span className="star">★</span> {product.rating}
                </td>
                <td className="shipping-details">
                  <div className="shipping-info-box">
                    <span className="shipping-icon">{getShippingIcon(shippingInfo)}</span>
                    <span className="shipping-text">{shippingInfo}</span>
                  </div>
                </td>
                <td>
                  <span className={`badge ${isFreeShipping ? "free-shipping" : "paid-shipping"}`}>
                    {isFreeShipping ? "✓ Free" : "Paid"}
                  </span>
                </td>
                <td className="return-policy">
                  {product.returnPolicy ? (
                    <span className="policy-badge">{product.returnPolicy}</span>
                  ) : (
                    <span className="no-policy">No info</span>
                  )}
                </td>
                <td>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="thumbnail"
                    onClick={() => handleImageClick(product.thumbnail)}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {selectedImage && (
        <div className="modal-overlay" onClick={handleModalClose}>
          <img
            src={selectedImage}
            alt="Enlarged view"
            className="modal-image"
          />
        </div>
      )}
    </div>
  )
}

export default App