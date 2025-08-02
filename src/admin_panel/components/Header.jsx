import {
  Avatar,
  Box,
  Button,
  Collapse,
  Container,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ExpandLess, ExpandMore, StarBorder } from "@mui/icons-material";
import DnsIcon from "@mui/icons-material/Dns";
import BookIcon from "@mui/icons-material/Book";
import LogoutIcon from "@mui/icons-material/Logout";
import axios from "axios";

const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState({});

  const handleClick = (menuName) => {
    setMenuOpen({ ...menuOpen, [menuName]: !menuOpen[menuName] });
  };

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/admin/login";
  };

  const [userName, setUserName] = useState(""); // State to hold the user's name

  useEffect(() => {
    // Fetch user's name from the database based on the email stored in the session
    const userEmail = sessionStorage.getItem("userEmail");
    if (userEmail) {
      fetchUserName(userEmail);
    }
  }, []);
  
  const fetchUserName = async (email) => {
    try {
      const response = await axios.get(`https://client.hireclassestakers.com/backend/FetchAdminUser.php?email=${email}`);
      if (response.data && response.data.length > 0) {
        // Assuming the response data is an array of admin users
        const user = response.data[0]; // Assuming the first item in the response array is the user
        setUserName(user.Name); // Set the user's name
      } else {
        console.error("No user found with the provided email");
      }
    } catch (error) {
      console.error("Error fetching user name:", error);
    }
  };

  return (
    <>
      <Stack
        sx={{
          width: "100%",
          backgroundColor: "#FFF",
          paddingLeft: "17px",
          paddingTop: "10px",
          paddingBottom: "10px",
          paddingRight: "15px",
        }}
      >
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <Box></Box>
                <Box>
                  <List sx={{ paddingLeft: "0", position: "relative" }}>
                    <ListItem
                      disablePadding
                      sx={{ display: "block", paddingLeft: 0 }}
                    >
                      <ListItemButton
                        onClick={() => handleClick("headerInfo")}
                        // sx={{ paddingLeft: 0 }}
                      >
                        <Avatar
                          alt="Remy Sharp"
                          src="https://mui.com/static/images/avatar/3.jpg"
                        />
                      </ListItemButton>
                      <Collapse
                        in={menuOpen["headerInfo"]}
                        timeout="auto"
                        unmountOnExit
                        sx={{
                          position: "absolute",
                          backgroundColor: "#FFF",
                          width: "13rem",
                          left: "-120px",
                        }}
                      >
                        <List component="div" disablePadding>
                          {/* <NavLink to="/admin/post">
                              <ListItemButton>
                                <ListItemIcon>
                                  <DnsIcon sx={{ color: "#000" }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary="All Post"
                                  sx={{
                                    color: "#000",
                                    textTransform: "capitalize",
                                  }}
                                />
                              </ListItemButton>
                            </NavLink>
                            <NavLink to="/admin/add-post">
                              <ListItemButton>
                                <ListItemIcon>
                                  <DnsIcon sx={{ color: "#000" }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary="Add Post"
                                  sx={{
                                    color: "#000",
                                    textTransform: "capitalize",
                                  }}
                                />
                              </ListItemButton>
                            </NavLink> */}
                          <Box sx={{ padding: '10px 10px'}}>
                            <ListItemText
                              primary={`Welcome, ${userName}`}
                              sx={{
                                color: "#000",
                                textTransform: "capitalize",
                              }}
                            />
                          </Box>
                          <hr />
                          <Button
                            onClick={handleLogout}
                            sx={{
                              marginLeft: "10px",
                              padding: "10px 10px",
                              textAlign: "center",
                              margin: "auto",
                              width: "100%",
                              color: "#333333",
                            }}
                          >

                            <LogoutIcon
                              sx={{ color: "#000", fontSize: "20px" }}
                            />{" "}
                            &nbsp;&nbsp; Logout{" "}
                          </Button>
                        </List>
                      </Collapse>
                    </ListItem>
                  </List>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Header;
