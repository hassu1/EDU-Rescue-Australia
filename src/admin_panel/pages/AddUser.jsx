import React, { useState } from "react";
import {
  Stack,
  Box,
  Container,
  TextField,
  Typography,
  Grid,
  Button,
} from "@mui/material";

import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { display } from "@mui/system";

const AddUser = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const formData = new FormData(e.target); // Use the form element to create FormData
  
    try {
      await axios.post(
        ``,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          timeout: 10000,
        }
      );
      navigate("../all-user");
    } catch (error) {
      // Handle errors
      console.error("Error:", error);
    }
  };

  return (
    <>
      <Stack>
        <Container>
          <Grid container>
            <Grid item lg={12} md={12} sm={12} xs={12} m={"auto"}>
              <Box
                display={"flex"}
                gap={"20px"}
                m={"auto"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography> Add User </Typography>
                <Button
                  sx={{
                    background:
                      "linear-gradient(90deg, #ff5860 0%, #ff55a5 100%)",
                  }}
                >
                  <Link to="../all-user" style={{ color: "#FFF" }}>
                    Total User
                  </Link>
                </Button>
              </Box>
            </Grid>
            <Box
              sx={{
                border: "1px solid #333333",
                width: "100%",
                marginTop: " 10px",
              }}
            />
            <form
              onSubmit={handleSubmit}
              style={{ width: "70%", margin: "15px auto" }}
            >
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="text"
                  name="Name"
                  label="Name"
                  value={formData.Name}
                  fullWidth
                  required
                  autoComplete="false"
                  onChange={handleChange}
                />
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="email"
                  name="Email"
                  label="Email"
                  value={formData.Email}
                  onChange={handleChange}
                  fullWidth
                  required
                  autoComplete="false"
                />
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="password"
                  name="Password"
                  label="Password"
                  value={formData.Password}
                  onChange={handleChange}
                  fullWidth
                  required
                  autoComplete="false"
                />
              </Grid>
              <Grid item xs={12}>
                <Box textAlign="center">
                  <Button
                    type="submit"
                    style={{
                      background: "#FFB02C",
                      boxShadow: "0 16px 32px 0 rgba(0, 40, 120, .35)",
                      transition: "all 0.5s ease",
                      borderColor: "#ffffff00",
                      padding: "10px",
                    }}
                  >
                    <Typography
                      fontSize={{ lg: "16px", xs: "14px" }}
                      fontWeight="600"
                      color="black"
                    >
                      Book Your Slot Now!
                    </Typography>
                  </Button>
                </Box>
              </Grid>
            </form>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default AddUser;
