import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Container,
  Grid,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Stack } from "@mui/system";

const EditUser = () => {

console.log('hello edit user')

  const navigate = useNavigate();
  const { id } = useParams();

  // Correctly using useState with array destructuring syntax
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Status: "",
  });

  const handleChange = (event) => {
    let value;
    if (event.target.name === "Status") {
      // Map the selected option to the corresponding database value
      value = event.target.value === "Active" ? "1" : "0";
      console.log("Selected option:", event.target.value);
      console.log("Mapped value:", value);
    } else {
      value = event.target.value;
    }

    setFormData({
      ...formData,
      [event.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(
      ``,
      formData
    );
    navigate("../all-user");
  };

  const loadUser = async () => {
    try {
      const result = await axios.get(
        ``
      );
      console.log(result.data);
      setFormData(result.data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    loadUser();
  }, [id]);

  return (
    <>
      <Stack sx={{
        padding:'30px 0px'
      }}>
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
                <Typography> Update User </Typography>
                <Button
                  sx={{
                    background:
                      "linear-gradient(90deg, #ff5860 0%, #ff55a5 100%)",
                  }}
                >
                  <Link
                    to="../all-user"
                    style={{ color: "#FFF" }}
                  >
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
            <form onSubmit={(e) => handleSubmit(e)} style={{ width: "100%" }}>
              <Container>
                <Grid container spacing={2}>
                  <Grid
                    item
                    xs={12}
                    sx={{ marginTop: "30px", marginBottom: "5px" }}
                  >
                    <TextField
                      type="text"
                      name="Name"
                      label="Name"
                      fullWidth
                      required
                      autoComplete="false"
                      sx={{
                        background: "transparent",
                      }}
                      value={formData.Name}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} mt="5px" mb="5px">
                    <TextField
                      type="email"
                      name="Email"
                      label="Email"
                      value={formData.Email}
                      fullWidth
                      required
                      autoComplete="false"
                      sx={{
                        background: "transparent",
                      }}
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12} mt="5px" mb="5px">
                    <FormControl fullWidth>
                      <InputLabel>Status</InputLabel>
                      <Select
                        name="Status"
                        value={formData.Status}
                        onChange={handleChange}
                      >
                        <MenuItem value={"1"}>Active</MenuItem>
                        <MenuItem value={"0"}>Inactive</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12}>
                    <Box textAlign="center">
                      <Button
                        type="submit"
                        style={{
                          background: "#F46530",
                          boxShadow: "0 16px 32px 0 rgba(0, 40, 120, .35)",
                          transition: "all 0.5s ease",
                          borderColor: "#ffffff00",
                          padding: "10px",
                          width: "100%",
                        }}
                      >
                        <Typography
                          fontSize={{ lg: "16px", xs: "14px" }}
                          fontWeight="600"
                          color="black"
                          fontFamily={"Poppins, sans-serif"}
                        >
                          Book Your Slot Now!
                        </Typography>
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Container>
            </form>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default EditUser;
