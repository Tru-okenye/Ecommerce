import { useState } from "react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";

// GET CATEGORIES
const GET_CATEGORIES = gql`
  query {
    categories {
      id
      name
    }
  }
`;

// ADD PRODUCT
const ADD_PRODUCT = gql`
  mutation AddProduct(
    $name: String!
    $description: String!
    $price: Float!
    $image: String!
    $category: ID!
    $stock: Int!
  ) {
    addProduct(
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

export default function AddProduct() {
  const navigate = useNavigate();
  const { data } = useQuery(GET_CATEGORIES);//fetch data (GET request equivalent)
  const [addProduct, { loading }] = useMutation(ADD_PRODUCT);//send data (POST request equivalent)

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });
const [uploading, setUploading] = useState(false);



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
    console.log("Upload response:", data);
    console.log("Image URL:", data.url);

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
      await addProduct({
        variables: {
          ...form,
          price: parseFloat(form.price),
          stock: parseInt(form.stock),
        },
      });

      alert("Product added successfully");
      navigate("/admin/products");
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="price"
          placeholder="Price"
          type="number"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />
        <br /><br />

        <input
          name="stock"
          placeholder="Stock"
          type="number"
          onChange={handleChange}
        />
        <br /><br />

        {/* CATEGORY DROPDOWN */}
        <select
          name="category"
          onChange={handleChange}
        >
          <option value="">Select Category</option>

          {data?.categories?.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button type="submit" disabled={loading || uploading}>
  {uploading ? "Uploading image..." : loading ? "Adding..." : "Add Product"}
</button>
      </form>
    </div>
  );
}