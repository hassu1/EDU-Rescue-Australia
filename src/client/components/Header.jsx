import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  Drawer,
  IconButton,
  useMediaQuery,
  Button,
  Container,
  Grid,
  List,
  ListItem,
  ListItemButton,
  Collapse,
} from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import { Link, NavLink } from "react-router-dom";
import { ArrowRightAltOutlined, EmailOutlined } from "@mui/icons-material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import images from "../../image";

const Header = () => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCollapse(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const isMobileView = useMediaQuery("(max-width: 650px)");
  const [isCollapse, setIsCollapse] = useState(false);

  const handleCollapse = () => {
    setIsCollapse(!isCollapse);
  };

  const toggleDrawer = () => {
    // console.log("Before Toggle:", isDrawerOpen);
    setDrawerOpen(!isDrawerOpen);
    // console.log("After Toggle:", isDrawerOpen);
    // console.log("isMobileView:", isMobileView);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  const navLinks = [
    {
      to: "/",
      label: "HOME",
      fontSize: { lg: "14px", md: "14px", sm: "10px", xs: "10px" },
    },
    {
      to: "about-us",
      label: "ABOUT US",
      fontSize: { lg: "14px", md: "14px", sm: "10px", xs: "10px" },
    },
    {
      label: "SERVICES",
      fontSize: { lg: "14px", md: "14px", sm: "10px", xs: "10px" },
      subLinks: [
        {
          to: "/online-class-help",
          label: "Online Class Help",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/online-exam-help",
          label: "Online Exam Help",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/online-assignment-help",
          label: "Online Assignment Help",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/online-essay-help",
          label: "Online Essay Help",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/homework",
          label: "Homework",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/research-proposal",
          label: "Research Proposal",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
        {
          to: "/thesis-help",
          label: "Thesis Help",
          fontSize: { lg: "14px", md: "14px", xs: "10px" },
        },
      ],
    },
    {
      to: "contact-us",
      label: "CONTACT US",
      fontSize: { lg: "14px", md: "14px", sm: "10px", xs: "10px" },
    },
  ];

  return (
    <>
      <header style={{ position: "relative", zIndex: 9 }}>
        <Box
          sx={{
            marginBottom: "2rem",
          }}
        >
          <Box
            sx={{
              padding: "8px 0",
            }}
          >
            <Container>
              <Grid container spacing={2} m={"auto"}>
                <Grid item xl={8} lg={8} md={8} sm={8} xs={12}>
                  <Box
                    sx={{
                      display: {
                        lg: "flex",
                        md: "flex",
                        sm: "block",
                        xs: "block",
                      },
                      gap: "10px",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: "2px",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <PhoneInTalkIcon sx={{ color: "#0057A3" }} />
                      <NavLink
                        to="tel:+61489988404"
                        style={{
                          fontSize: "15px",
                          fontWeight: "400",
                          color: "#0E2A46",
                          textDecoration: "none",
                        }}
                      >
                        (+61)-489-988-404
                      </NavLink>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        gap: "2px",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <EmailOutlined sx={{ color: "#0057A3" }} />
                      <NavLink
                        to="mailto:info@edurescueau.com
"
                        style={{
                          fontSize: "15px",
                          fontWeight: "400",
                          color: "#0E2A46",
                          textDecoration: "none",
                        }}
                      >
                        info@edurescueau.com

                      </NavLink>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Container>
          </Box>
        </Box>

        <Stack id="headerSticky">
          <Container>
            <Box
              sx={{
                padding: "0 15px",
                borderRadius: "8px",
                backgroundColor: "#FFF",
                boxShadow: "rgba(100,100,111,.2) 0 7px 29px 0",
              }}
            >
              <Box sx={{ position: "relative" }}>
                <Grid
                  container
                  spacing={2}
                  alignItems={"center"}
                  textAlign={"center"}
                  justifyContent={"center"}
                >
                  <Grid item xl={2} lg={2} md={2} sm={2} xs={6}>
                    <NavLink to={'/'}>
                      <figure>
                        <img alt="LOGO" src={images.logo} />
                      </figure>
                    </NavLink>
                  </Grid>
                  <Grid item xl={8} lg={8} md={8} sm={7} xs={6} m={"auto"}>
                    {/* Desktop View */}
                    {!isMobileView && (
                      <Box
                        p="5px"
                        display="flex"
                        gap="10px"
                        alignItems={"center"}
                        justifyContent={"center"}
                      >
                        <List
                          sx={{
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          {navLinks.map((link, key) => (
                            <Box key={key}>
                              {link.subLinks ? (
                                <ListItem
                                  disablePadding
                                  sx={{ display: "block" }}
                                  onClick={handleCollapse}
                                  ref={dropdownRef}
                                  style={{
                                    marginTop: "-1px",
                                  }}
                                >
                                  <NavLink
                                    to={link.to}
                                    style={{
                                      textDecoration: "none",
                                      color: "inherit",
                                      padding: "0 5px",
                                    }}
                                  >
                                    <ListItemButton
                                      sx={{ position: "relative" }}
                                    >
                                      <Typography
                                        fontWeight="600"
                                        fontSize={{
                                          lg: "15px",
                                          md: "13px",
                                          sm: "12px",
                                          xs: "15px",
                                        }}
                                        color="black"
                                        fontFamily="Poppins, sans-serif"
                                      >
                                        {link.label}
                                      </Typography>

                                      {isCollapse ? (
                                        <ExpandLessIcon />
                                      ) : (
                                        <ExpandMoreIcon />
                                      )}
                                    </ListItemButton>
                                  </NavLink>
                                  <Collapse
                                    in={isCollapse}
                                    timeout="auto"
                                    unmountOnExit
                                    sx={{ position: "absolute", width: "143%" }}
                                  >
                                    {link.subLinks.map((sublink, subIndex) => (
                                      <ListItem
                                        key={subIndex}
                                        disablePadding
                                        sx={{
                                          display: "block",
                                          backgroundColor: "#FFF",
                                          boxShadow:
                                            "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                                          position: "relative",
                                          zIndex: "9",
                                        }}
                                      >
                                        <NavLink
                                          to={sublink.to}
                                          sx={{ opacity: isCollapse ? 1 : 0 }}
                                        >
                                          <ListItemButton
                                            sx={{
                                              height: "auto",
                                              justifyContent: "center",
                                            }}
                                          >
                                            <Typography
                                              fontWeight="600"
                                              fontSize="12px"
                                              color="black"
                                              fontFamily="Poppins, sans-serif"
                                            >
                                              {sublink.label}
                                            </Typography>
                                          </ListItemButton>
                                        </NavLink>
                                      </ListItem>
                                    ))}
                                  </Collapse>
                                </ListItem>
                              ) : (
                                <ListItem
                                  disablePadding
                                  sx={{ display: "block" }}
                                >
                                  <NavLink
                                    to={link.to}
                                    style={{
                                      padding: "0 5px",
                                      textDecoration: "none",
                                      color: "inherit",
                                    }}
                                  >
                                    <ListItemButton>
                                      <Typography
                                        fontWeight="600"
                                        fontSize={{
                                          lg: "15px",
                                          md: "13px",
                                          sm: "12px",
                                          xs: "14px",
                                        }}
                                        color="black"
                                        fontFamily="Poppins, sans-serif"
                                      >
                                        {link.label}
                                      </Typography>
                                    </ListItemButton>
                                  </NavLink>
                                </ListItem>
                              )}
                            </Box>
                          ))}
                        </List>
                      </Box>
                    )}

                    {/* Mobile View */}
                    {isMobileView && (
                      <IconButton
                        onClick={() => toggleDrawer()}
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                      >
                        <MenuIcon />
                      </IconButton>
                    )}

                    <Drawer
                      anchor="left"
                      open={isDrawerOpen}
                      onClose={toggleDrawer}
                    >
                      <>
                        <Box component="div" p={2}>
                          <NavLink to="/" onClick={closeDrawer}>
                            <img
                              alt="LOGO"
                              src={images.logo}
                              style={{ width: "200px" }}
                            />
                          </NavLink>
                        </Box>
                        <Box p="10px">
                          {/* Your navigation links go here */}
                          <List>
                            {navLinks.map((link, index) => (
                              <div key={index}>
                                {link.subLinks ? (
                                  <ListItem
                                    disablePadding
                                    sx={{ display: "block" }}
                                    onClick={handleCollapse}
                                  >
                                    <NavLink
                                      to={link.to}
                                      style={{
                                        textDecoration: "none",
                                        color: "inherit",
                                        padding: "0 5px",
                                      }}
                                    >
                                      <ListItemButton
                                        sx={{ position: "relative" }}
                                      >
                                        <Typography
                                          fontWeight="600"
                                          fontSize="15px"
                                          color="black"
                                          fontFamily="Poppins, sans-serif"
                                        >
                                          {link.label}
                                        </Typography>

                                        {isCollapse ? (
                                          <ExpandLessIcon />
                                        ) : (
                                          <ExpandMoreIcon />
                                        )}
                                      </ListItemButton>
                                    </NavLink>
                                    <Collapse
                                      in={isCollapse}
                                      timeout="auto"
                                      unmountOnExit
                                      sx={{
                                        position: {
                                          lg: "absolute",
                                          md: "absolute",
                                          sm: "absolute",
                                          xs: "static",
                                        },
                                        width: {
                                          lg: "143%",
                                          md: "143%",
                                          sm: "143%",
                                          xs: "100%",
                                        },
                                      }}
                                    >
                                      {link.subLinks.map(
                                        (sublink, subIndex) => (
                                          <ListItem
                                            key={subIndex}
                                            disablePadding
                                            sx={{
                                              display: "block",
                                              backgroundColor: "#FFF",
                                            }}
                                          >
                                            <NavLink
                                              to={sublink.to}
                                              sx={{
                                                opacity: isCollapse ? 1 : 0,
                                              }}
                                              onClick={closeDrawer}
                                            >
                                              <ListItemButton
                                                sx={{
                                                  height: "auto",
                                                  justifyContent: "center",
                                                }}
                                              >
                                                <Typography
                                                  fontWeight="600"
                                                  fontSize="13px"
                                                  color="black"
                                                  fontFamily="Poppins, sans-serif"
                                                >
                                                  {sublink.label}
                                                </Typography>
                                              </ListItemButton>
                                            </NavLink>
                                          </ListItem>
                                        )
                                      )}
                                    </Collapse>
                                  </ListItem>
                                ) : (
                                  <ListItem
                                    disablePadding
                                    sx={{ display: "block" }}
                                  >
                                    <NavLink
                                      to={link.to}
                                      onClick={closeDrawer}
                                      style={{
                                        padding: "0 5px",
                                        textDecoration: "none",
                                        color: "inherit",
                                      }}
                                    >
                                      <ListItemButton>
                                        <Typography
                                          fontWeight="600"
                                          fontSize="15px"
                                          color="black"
                                          fontFamily="Poppins, sans-serif"
                                        >
                                          {link.label}
                                        </Typography>
                                      </ListItemButton>
                                    </NavLink>
                                  </ListItem>
                                )}
                              </div>
                            ))}
                          </List>
                          {/* Repeat for other links */}
                        </Box>
                      </>
                    </Drawer>
                  </Grid>
                  <Grid
                    item
                    xl={2}
                    lg={2}
                    md={2}
                    sm={3}
                    xs={0}
                    className="NoneN"
                  >
                    <NavLink to={'javascript:void(Tawk_API.toggle())'}>
                        <Button
                      sx={{
                        backgroundColor: "#0057A3",
                        color: "#FFF",
                        fontWeight: "500",
                        lineHeight: "54px",
                        transition: ".4s",
                        borderRadius: "5px",
                        height: "45px",
                        "&:hover": {
                          backgroundColor: "#0057A3", // Change background color on hover
                          borderColor: "#FFF", // Change border color on hover
                          color: "#FFF",
                        },
                        padding: {
                          lg: "0 25px",
                          md: "0 20px",
                          sm: "1px 1px",
                          xs: "0 17px",
                        },
                      }}
                    >
                      Live Chat <ArrowRightAltOutlined />
                    </Button>
                    </NavLink>
                   
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Container>
        </Stack>
      </header>
    </>
  );
};

export default Header;
