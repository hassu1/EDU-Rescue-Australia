import React, { useState, useEffect } from "react";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { compare } from "bcryptjs";
import { Helmet } from "react-helmet-async";
import {
  EmailOutlined,
  PanoramaFishEyeOutlined,
  PasswordOutlined,
  RemoveRedEyeOutlined,
} from "@mui/icons-material";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
const Login = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Or document.getElementById('root').scrollTo(0, 0);
  }, []);

  //   const fetchUser = import.meta.env.VITE_FETCHUSER_URL;

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  useEffect(() => {
    // Check if the user is already logged in
    const userEmail = sessionStorage.getItem("userEmail");
    const isActive = sessionStorage.getItem("isActive");

    if (userEmail && isActive === "true") {
      navigate("/admin");
    }
  }, [navigate]);

  // Function to compare hashed passwords
  const comparePasswords = async (password1, password2) => {
    try {
      // Compare the provided password (plain text) with the hashed password (stored in the database)
      const passwordsMatch = await compare(password1, password2);
      return passwordsMatch;
    } catch (error) {
      // Handle error (e.g., hashing error)
      console.error("Error comparing passwords:", error);
      return false; // Return false in case of error
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Call your login API here
      const response = await loginAPI(email, password);
      console.log("Login API response:", response);

      // Find the user with the provided email and password
      const user = response.find(
        (user) =>
          user.Email === email && comparePasswords(password, user.Password)
      );

      // Check if a user with the provided email and password exists
      if (user) {
        // Check if the account is active
        if (user.Active === "1") {
          console.log("Login successful");

          // Store user information in session storage
          sessionStorage.setItem("userEmail", email);
          sessionStorage.setItem("isActive", true); // Store isActive as a boolean

          // Redirect user to the admin dashboard
          // navigate("/admin"); // Explicitly navigate to the admin route
          window.location.href = "/admin";
        } else {
          setError("Account is inactive");
        }
      } else {
        setError("Incorrect email or password");
      }
    } catch (error) {
      console.error("Login failed:", error.message);
      setError("Failed to log in. Please try again later.");
    }
  };

  // Simulate login API call
  const loginAPI = async (email, password) => {
    const response = await fetch(
      "",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to login");
    }

    return response.json();
  };

  return (
    <section className="UserLogin">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="form_wrapper">
              <div className="form_container">
                <div className="title_container">
                  <h2>LOGIN</h2>
                </div>
                <div className="row clearfix">
                  <div className="">
                    <form onSubmit={handleLogin}>
                      <div className="input_field">
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <EmailOutlined />
                        </span>
                        <input
                          type="email"
                          className="form-control"
                          name="Email"
                          placeholder="Email Address"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="input_field">
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <PasswordOutlined
                            onClick={togglePasswordVisibility}
                          />
                          {showPassword ? (
                            <VisibilityOffIcon
                              onClick={togglePasswordVisibility}
                              sx={{ position: "absolute", left: "300px" }}
                            />
                          ) : (
                            <RemoveRedEyeOutlined
                              onClick={togglePasswordVisibility}
                              sx={{ position: "absolute", left: "300px" }}
                            />
                          )}
                        </span>
                        <input
                          type={showPassword ? "text" : "password"}
                          name="Password"
                          className="form-control"
                          placeholder="Password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <input
                        className="button"
                        type="submit"
                        name="submit"
                        value="Login"
                      />
                    </form>
                    {error && <p style={{ color: "#000" }}>{error}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
