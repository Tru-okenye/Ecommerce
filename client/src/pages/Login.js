import { useState } from "react";
import { useMutation, gql } from "@apollo/client";


const LOGIN_USER = gql`
  mutation Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        token

        user {
          id
          name
          email
          role
        }
      }
    }
`;

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loginUser, { loading, error }] = useMutation(LOGIN_USER);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

      try {
      const res = await loginUser({
        variables: form,
      });

      localStorage.setItem("token", res.data.login.token);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.login.user)
      );


      if (res.data.login.user.role === "admin") {
        window.location.href = "/admin/products/new";
      } else {
        window.location.href = "/";
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input
          name="password"
          placeholder="Password"
          type="password"
          onChange={handleChange}
        />

        <button type="submit">
          {loading ? "Loading..." : "Login"}
        </button>

        {error && <p style={{ color: "red" }}>{error.message}</p>}
      </form>
    </div>
  );
}