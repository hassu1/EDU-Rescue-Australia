import React, { useState } from "react";
import {
  Stack,
  Box,
  Typography,
  Button,
  ListItem,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import HorizontalSplitOutlinedIcon from "@mui/icons-material/HorizontalSplitOutlined";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import { Link, NavLink } from "react-router-dom";
import PostAddIcon from "@mui/icons-material/PostAdd";
import BookIcon from "@mui/icons-material/Book";
import ArrowDropDownCircleOutlinedIcon from "@mui/icons-material/ArrowDropDownCircleOutlined";
import { ExpandLess, ExpandMore, StarBorder } from "@mui/icons-material";
import DnsIcon from "@mui/icons-material/Dns";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDrop, setIsDrop] = useState(false);

  const [menuOpen, setMenuOpen] = useState({});

  const handleClick = (menuName) => {
    setMenuOpen({ ...menuOpen, [menuName]: !menuOpen[menuName] });
  };

  // const navv = [
  //   {
  //     Title: "Dashbaord",
  //     Icon: (
  //       <DashboardCustomizeOutlinedIcon
  //         sx={{
  //           color: "#fff",
  //           height: "19px",
  //           transition: "all 0.5s ease",
  //           minWidth: "50px",
  //           fontSize: "14px",
  //           textAlign: "center",
  //           lineHeight: "60px",
  //         }}
  //       />
  //     ),
  //     url: "/admin",
  //   },
  //   {
  //     Title: "Blogs",
  //     Icon: (
  //       <BookIcon
  //         sx={{
  //           color: "#fff",
  //           height: "19px",
  //           transition: "all 0.5s ease",
  //           minWidth: "50px",
  //           fontSize: "14px",
  //           textAlign: "center",
  //           lineHeight: "60px",
  //         }}
  //       />
  //     ),
  //     url: "#!",
  //     downArrow: (
  //       <ArrowDropDownCircleOutlinedIcon
  //         sx={{
  //           color: "#fff",
  //           height: "19px",
  //           transition: "all 0.5s ease",
  //           minWidth: "50px",
  //           fontSize: "14px",
  //           textAlign: "center",
  //           lineHeight: "60px",
  //         }}
  //       />
  //     ),
  //     subLinks: [
  //       {
  //         Title: "Add Post",
  //         Icon: (
  //           <PostAddIcon
  //             sx={{
  //               color: "#fff",
  //               height: "19px",
  //               transition: "all 0.5s ease",
  //               minWidth: "50px",
  //               fontSize: "14px",
  //               textAlign: "center",
  //               lineHeight: "60px",
  //             }}
  //           />
  //         ),
  //         url: "/add-post",
  //       },
  //     ],
  //   },
  // ];

  const toggleSidebar = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <Stack className={`sidebar ${isOpen ? "open" : ""}`}>
      <Box
        sx={{
          height: "60px",
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        <DiamondOutlinedIcon
          sx={{
            color: "#fff",
            height: "25px",
            minWidth: "50px",
            fontSize: "20px",
            textAlign: "center",
            lineHeight: "60px",
            visibility: isOpen ? "intial" : "hidden",
          }}
        />
        <Typography
          color={"#fff"}
          fontFamily={"Poppins"}
          fontSize={"20px"}
          sx={{ visibility: isOpen ? "intial" : "hidden" }}
        >
          SideMenu
        </Typography>
        <Button onClick={toggleSidebar} sx={{}}>
          <HorizontalSplitOutlinedIcon
            sx={{
              position: "absolute",
              top: "50%",
              right: 0,
              transform: "translateY(-50%)",
              fontSize: "23px",
              cursor: "pointer",
              transition: "all 0.5s ease",
              color: "#FFF",
              textAlign: "right",
              left: isOpen ? "36px" : "-8.2rem",
              
            }}
          />
        </Button>
      </Box>
      <hr />

      <Box
        sx={{
          padding: "10px 0px",
        }}
      >
        <NavLink to="/admin">
          <Box
            sx={{
              height: "60px",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            <DashboardCustomizeOutlinedIcon
              sx={{
                color: "#fff",
                height: "19px",
                transition: "all 0.5s ease",
                minWidth: "50px",
                fontSize: "14px",
                textAlign: "center",
                lineHeight: "60px",
              }}
            />
            <Typography
              color={"#fff"}
              fontFamily={"Poppins"}
              fontSize={"14px"}
              sx={{
                transition: "all 0.5s ease",
                visibility: isOpen ? "intial" : "hidden" ,
                display: "flex",
                alignItems: "center",
              }}
            >
              Dashbaord
            </Typography>
          </Box>
        </NavLink>
      </Box>
      <hr />
      <List sx={{ paddingLeft: "0" }}>
        <ListItem disablePadding sx={{ display: "block", paddingLeft: 0 }}>
          <ListItemButton
            onClick={() => handleClick("blog")}
            // sx={{ paddingLeft: 0 }}
          >
            <ListItemIcon>
              <BookIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="Blog" sx={{ color: "#FFF", opacity: isOpen ? "1" : "0",  }} />
            {menuOpen["blog"] ? (
            <ExpandLess sx={{ color: "#FFF", visibility: isOpen ? "intial" : "hidden" }} />
            ) : (
              <ExpandMore sx={{ color: "#FFF" , visibility: isOpen ? "intial" : "hidden" }} />
            )}
          </ListItemButton>
          <Collapse in={menuOpen["blog"]} timeout="auto" unmountOnExit >
            <List component="div" disablePadding>
              <NavLink to="/admin/post">
                <ListItemButton >
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="All Post"
                    sx={{ color: "#FFF", textTransform: "capitalize", visibility: isOpen ? "intial" : "hidden"  }}
                  />
                </ListItemButton>
              </NavLink>
              <NavLink to="/admin/add-post">
                <ListItemButton >
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Add Post"
                    sx={{ color: "#FFF", textTransform: "capitalize", visibility: isOpen ? "intial" : "hidden" }}
                  />
                </ListItemButton>
              </NavLink>
              <hr />
              <NavLink to="/admin/categories">
                <ListItemButton >
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="All Categories"
                    sx={{ color: "#FFF", textTransform: "capitalize", visibility: isOpen ? "intial" : "hidden" }}
                  />
                </ListItemButton>
              </NavLink>
              <NavLink to="/admin/add-category">
                <ListItemButton >
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Add Categories"
                    sx={{ color: "#FFF", textTransform: "capitalize",visibility: isOpen ? "intial" : "hidden" }}
                  />
                </ListItemButton>
              </NavLink>
            </List>
          </Collapse>
        </ListItem>
      </List>
      <hr />
      <List sx={{ paddingLeft: "0" }}>
        <ListItem disablePadding sx={{ display: "block", paddingLeft: 0 }}>
          <ListItemButton
            onClick={() => handleClick("user")}
            // sx={{ paddingLeft: '14px' }}
          >
            <ListItemIcon>
              <BookIcon sx={{ color: "#fff" }} />
            </ListItemIcon>
            <ListItemText primary="User" sx={{ color: "#FFF" , visibility: isOpen ? "intial" : "hidden" }} />
            {menuOpen["user"] ? (
              <ExpandLess sx={{ color: "#FFF", visibility: isOpen ? "intial" : "hidden"  }} />
            ) : (
              <ExpandMore sx={{ color: "#FFF" , visibility: isOpen ? "intial" : "hidden"  }} />
            )}
          </ListItemButton>
          <Collapse in={menuOpen["user"]} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <NavLink to="/admin/all-user">
                <ListItemButton>
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="All User"
                    sx={{ color: "#FFF", textTransform: "capitalize",visibility: isOpen ? "intial" : "hidden"  }}
                  />
                </ListItemButton>
              </NavLink>
              <NavLink to="/admin/add-user">
                <ListItemButton>
                  <ListItemIcon>
                    <DnsIcon sx={{ color: "#FFF" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Add User"
                    sx={{ color: "#FFF", textTransform: "capitalize",visibility: isOpen ? "intial" : "hidden"  }}
                  />
                </ListItemButton>
              </NavLink>
            </List>
          </Collapse>
        </ListItem>
      </List>
      <hr />
      <Box
        sx={{
          padding: "10px 0px",
        }}
      >
        <NavLink to="/admin/leads" >
          <Box
            sx={{
              height: "60px",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            <DashboardCustomizeOutlinedIcon
              sx={{
                color: "#fff",
                height: "19px",
                transition: "all 0.5s ease",
                minWidth: "50px",
                fontSize: "14px",
                textAlign: "center",
                lineHeight: "60px",
              }}
            />
            <Typography
              color={"#fff"}
              fontFamily={"Poppins"}
              fontSize={"14px"}
              sx={{
                transition: "all 0.5s ease",
                opacity: isOpen ? "1" : "0",
                display: "flex",
                alignItems: "center",
              }}
            >
              Leads
            </Typography>
          </Box>
        </NavLink>
      </Box>
    </Stack>
  );
}

export default Sidebar;
