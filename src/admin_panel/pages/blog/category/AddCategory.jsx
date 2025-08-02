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

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    tname: "",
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
        `https://client.hireclassestakers.com/backend/addcategory.php`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          timeout: 10000,
        }
      );
      navigate("../categories");
    } catch (error) {
      // Handle errors
      console.error("Error:", error);
    }
  };

  return (
    <>
     <Stack
        style={{
          backgroundColor: "#153257",
          padding: "40px 0px 30px",
          marginBottom: "50px",
          textAlign: "center",
        }}
      >
        <Container>
          <Box
            display={"flex"}
            justifyContent={"center"}
            sx={{ margin: "auto" }}
            textAlign={"center"}
          >
            <Typography
              variant="h1"
              sx={{
                color: "#FFB02C",
                fontSize: {
                  lg: "30px",
                  md: "30px",
                  xs: "25px",
                },
              }}
            >
              Add Category
            </Typography>
          </Box>
        </Container>
      </Stack>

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
                <Typography> Add Category </Typography>
                <Button
                  sx={{
                    background:
                      "linear-gradient(90deg, #ff5860 0%, #ff55a5 100%)",
                  }}
                >
                  <Link to="../categories" style={{ color: "#FFF" }}>
                    Total Categories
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
                  name="tname"
                  label="Name"
                  value={formData.Name}
                  fullWidth
                  required
                  autoComplete="false"
                  onChange={handleChange}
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

export default AddCategory;
