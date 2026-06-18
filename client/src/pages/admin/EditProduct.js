import { useEffect, useState } from "react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { useNavigate, useParams } from "react-router-dom";

// GET SINGLE PRODUCT
const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      description
      price
      image
      stock
      category {
        id
        name
      }
    }
  }
`;

// GET CATEGORIES
const GET_CATEGORIES = gql`
  query {
    categories {
      id
      name
    }
  }
`;

// UPDATE PRODUCT
const UPDATE_PRODUCT = gql`
  mutation UpdateProduct(
    $id: ID!
    $name: String
    $description: String
    $price: Float
    $image: String
    $category: ID
    $stock: Int
  ) {
    updateProduct(
      id: $id
      name: $name
      description: $description
      price: $price
      image: $image
      category: $category
      stock: $stock
    ) {
      id
      name
    }
  }
`;

export default function EditProduct() {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const { id } = useParams();

  const { data, loading } = useQuery(GET_PRODUCT, {
    variables: { id },
  });

  const { data: categoriesData } = useQuery(GET_CATEGORIES);

  const [updateProduct, { loading: updating }] =
    useMutation(UPDATE_PRODUCT);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  // PREFILL FORM
  useEffect(() => {
    if (data?.product) {
      setForm({
        name: data.product.name,
        description: data.product.description,
        price: data.product.price,
        image: data.product.image,
        category: data.product.category?.id || "",
        stock: data.product.stock,
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
const handleImageUpload = async (e) => {
  const file = e.target.files[0];

  const formData = new FormData();
  formData.append("image", file);

  setUploading(true);

  try {
    const res = await fetch("http://localhost:4000/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setForm((prev) => ({
      ...prev,
      image: data.url,
    }));

  } catch (err) {
    console.log(err);
    alert("Image upload failed");
  } finally {
    setUploading(false);
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProduct({
        variables: {
          id,
          name: form.name,
          description: form.description,
          price: parseFloat(form.price),
          image: form.image,
          category: form.category,
          stock: parseInt(form.stock),
        },
      });

      alert("Product updated successfully");

      navigate("/admin/products");
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          value={form.name}
          placeholder="Product Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="description"
          value={form.description}
          placeholder="Description"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="price"
          value={form.price}
          type="number"
          placeholder="Price"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />
        {form.image && (
        <div style={{ marginTop: "10px" }}>
          <img
            src={form.image}
            alt="product"
            width="120"
            style={{ borderRadius: "8px" }}
          />
        </div>
      )}
        <br /><br />

        <input
          name="stock"
          value={form.stock}
          type="number"
          placeholder="Stock"
          onChange={handleChange}
        />
        <br /><br />

        {/* CATEGORY DROPDOWN */}
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>

          {categoriesData?.categories?.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button type="submit" disabled={updating || uploading}>
  {uploading ? "Uploading image..." : updating ? "Updating..." : "Update Product"}
</button>
      </form>
    </div>
  );
}