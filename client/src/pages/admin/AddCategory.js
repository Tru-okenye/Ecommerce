import { useState } from "react";
import { gql, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const ADD_CATEGORY = gql`
  mutation AddCategory($name: String!) {
    addCategory(name: $name) {
      id
      name
    }
  }
`;

export default function AddCategory() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const [addCategory, { loading }] = useMutation(ADD_CATEGORY);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      alert("Category name is required");
      return;
    }

    try {
      await addCategory({
        variables: { name },
      });

      alert("Category added successfully");
      navigate("/admin/categories");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h2>Add Category</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Category"}
        </button>
      </form>
    </div>
  );
}