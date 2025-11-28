import React, { useEffect, useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Image as ImageIcon,
  Package,
  AlertCircle,
  X
} from "lucide-react";

interface Product {
  productId: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string;
  category?: string;
  weight?: string;
  isActive: boolean;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imageUrl: "",
    category: "",
    weight: ""
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5099/v1/Product/All", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return formData.imageUrl || null;

    try {
      setUploading(true);
      const token = localStorage.getItem("token");
      const formDataImg = new FormData();
      formDataImg.append("image", imageFile);

      const res = await fetch("http://localhost:5099/v1/Admin/Products/UploadImage", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formDataImg
      });

      const data = await res.json();
      if (data.success) {
        return data.imageUrl;
      }
      return null;
    } catch (err) {
      console.error("Image upload failed:", err);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Upload image first if selected
    const imageUrl = await uploadImage();

    const payload = {
      ...formData,
      imageUrl: imageUrl || formData.imageUrl,
      price: Number(formData.price),
      stock: Number(formData.stock)
    };

    try {
      const token = localStorage.getItem("token");

      if (editMode && currentProduct) {
        // Update product
        const res = await fetch(
          `http://localhost:5099/v1/Product/Update/${currentProduct.productId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(payload)
          }
        );

        const data = await res.json();
        if (data.success) {
          alert("Product updated successfully!");
          fetchProducts();
          closeModal();
        }
      } else {
        // Create product
        const res = await fetch("http://localhost:5099/v1/Product/Create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success) {
          alert("Product created successfully!");
          fetchProducts();
          closeModal();
        }
      }
    } catch (err) {
      alert("Operation failed. Please try again.");
    }
  };

  const handleDelete = async (productId: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5099/v1/Product/Delete/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      if (data.success) {
        alert("Product deleted successfully!");
        fetchProducts();
      }
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  const openCreateModal = () => {
    setEditMode(false);
    setCurrentProduct(null);
    setFormData({
      name: "",
      description: "",
      price: 0,
      stock: 0,
      imageUrl: "",
      category: "",
      weight: ""
    });
    setImageFile(null);
    setImagePreview("");
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditMode(true);
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl || "",
      category: product.category || "",
      weight: product.weight || ""
    });
    setImagePreview(product.imageUrl || "");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditMode(false);
    setCurrentProduct(null);
    setImageFile(null);
    setImagePreview("");
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#FF9900]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0F1111]">Products Management</h1>
          <p className="text-[#565959] mt-1">Manage your product inventory</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFD814] to-[#F7CA00] hover:from-[#F7CA00] hover:to-[#F0B800] text-[#0F1111] font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-[#565959]" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-12 text-center">
          <Package className="mx-auto text-[#565959] mb-4" size={48} />
          <p className="text-[#565959]">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.productId}
              className="bg-white rounded-lg shadow-md border border-[#D5D9D9] overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-[#F7F7F7] flex items-center justify-center">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon className="text-[#D5D9D9]" size={64} />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#0F1111] text-lg mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-[#565959] mb-2 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-[#B12704]">
                    {product.price.toLocaleString()}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      product.stock > 10
                        ? "bg-green-100 text-green-700"
                        : product.stock > 0
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    Stock: {product.stock}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(product)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#0066C0] hover:bg-[#004F99] text-white rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.productId)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#CC0C39] hover:bg-[#B00A32] text-white rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-[#D5D9D9] p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#0F1111]">
                {editMode ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={closeModal}
                className="text-[#565959] hover:text-[#0F1111] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                  Product Image
                </label>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-full h-48 bg-[#F7F7F7] border-2 border-dashed border-[#D5D9D9] rounded-lg flex items-center justify-center">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover rounded-lg"
                      />
                    ) : (
                      <ImageIcon className="text-[#D5D9D9]" size={64} />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-sm text-[#565959] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#FFD814] file:text-[#0F1111] hover:file:bg-[#F7CA00]"
                  />
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                  Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Price () *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: parseFloat(e.target.value) })
                    }
                    className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Stock *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                  />
                </div>
              </div>

              {/* Category & Weight */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0F1111] mb-2">
                    Weight
                  </label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                    placeholder="e.g., 500g, 1kg"
                    className="w-full px-4 py-3 border-2 border-[#D5D9D9] rounded-lg focus:border-[#FF9900] focus:outline-none"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 bg-white hover:bg-[#F7F7F7] text-[#0F1111] font-semibold rounded-lg border-2 border-[#D5D9D9] hover:border-[#131921] transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#FFD814] to-[#F7CA00] hover:from-[#F7CA00] hover:to-[#F0B800] text-[#0F1111] font-bold rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {uploading
                    ? "Uploading..."
                    : editMode
                    ? "Update Product"
                    : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
