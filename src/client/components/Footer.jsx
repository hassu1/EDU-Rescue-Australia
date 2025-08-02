import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";
import { NavLink } from "react-router-dom";
import ArrowRightOutlinedIcon from "@mui/icons-material/ArrowRightOutlined";

const footerLink = [

    {
    to: "/online-class-help",
    label: "Online Class Help",
  },
    {
    to: "/online-exam-help",
    label: "Online Exam Help",
  },
  {
    to: "/online-assignment-help",
    label: "Online Assignment Help",
  },
  {
    to: "/online-essay-help",
    label: "Online Essay Help",
  },
  {
    to: "/homework",
    label: "Homework",
  },
  {
    to: "/research-proposal",
    label: "Research Proposal",
  },
  {
    to: "/thesis-help",
    label: "Thesis Help",
  },
];

const footerLinkTwo = [
  {
    to: "/about-us",
    label: "About Us",
  },
  {
    to: "/contact-us",
    label: "Contact Us",
  },
  {
    to: "/terms",
    label: "Terms & Conditions",
  },
  {
    to: "/privacy-policy",
    label: "Privacy Policy",
  },
];

const Footer = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${images.FooterBg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          padding: "80px 0px 0px 0px",
        }}
      >
        <Container>
          <Grid container spacing={3}>
            <Grid item xl={3} lg={3} md={6} sm={6} xs={12}>
              <Box>
                <figure>
                  <img alt="" src={images.whiteLogo} style={{ width: "75%" }} />
                </figure>
                <Typography
                  variant="body1"
                  fontFamily={"Poppins"}
                  color="#FFF"
                  fontSize={"13px"}
                  fontWeight={"400"}
                  textAlign={"left"}
                >
                  We are dedicated perfectionists, offering proactive expertise. With fervor, we meticulously refine your papers, striving to enhance the overall quality of your work.
                </Typography>
              </Box>
            </Grid>
            <Grid item xl={3} lg={3} md={6} sm={6} xs={12}>
              <Typography
                fontFamily={"Poppins"}
                fontWeight={"600"}
                fontSize={"20px"}
                color={"#FFF"}
                variant="h2"
              >
                OUR SERVICES
              </Typography>

              {footerLink.map((item, key) => (
                <Box style={{ margin: "20px auto" }} key={key}>
                  <NavLink
                    className={"HoverNavUnderline"}
                    to={item.to}
                    style={{
                      display: "flex",
                      gap: "5px",
                      alignItems: "center",

                      transition: "backgroundSize .3s linear",
                    }}
                  >
                    <ArrowRightOutlinedIcon
                      sx={{
                        color: "#FFF",
                        fontSize: "20px",
                        marginLeft: "-8px",
                      }}
                    />
                    <Typography
                      variant="h3"
                      color={"#FFF"}
                      fontFamily={"Poppins"}
                      fontSize={"13px"}
                      fontWeight={"500"}
                    >
                      {item.label}
                    </Typography>
                  </NavLink>
                </Box>
              ))}
            </Grid>
            <Grid item xl={3} lg={3} md={6} sm={6} xs={12}>
              <Typography
                fontFamily={"Poppins"}
                fontWeight={"600"}
                fontSize={"20px"}
                color={"#FFF"}
                variant="h2"
              >
                Quick Links:
              </Typography>

              {footerLinkTwo.map((item, key) => (
                <Box style={{ margin: "20px auto" }} key={key}>
                  <NavLink
                    className={"HoverNavUnderline"}
                    to={item.to}
                    style={{
                      display: "flex",
                      gap: "5px",
                      alignItems: "center",

                      transition: "backgroundSize .3s linear",
                    }}
                  >
                    <ArrowRightOutlinedIcon
                      sx={{
                        color: "#FFF",
                        fontSize: "20px",
                        marginLeft: "-8px",
                      }}
                    />
                    <Typography
                      variant="h3"
                      color={"#FFF"}
                      fontFamily={"Poppins"}
                      fontSize={"13px"}
                      fontWeight={"500"}
                    >
                      {item.label}
                    </Typography>
                  </NavLink>
                </Box>
              ))}
            </Grid>
            <Grid item xl={3} lg={3} md={6} sm={6} xs={12}>
              <Typography
                fontFamily={"Poppins"}
                fontWeight={"600"}
                fontSize={"20px"}
                color={"#FFF"}
                variant="h2"
              >
                Quick Links:
              </Typography>

              <Box style={{ margin: "20px auto" }}>
                <NavLink
                  className={"HoverNavUnderline"}
                  to="tel:+61489988404"
                  style={{
                    display: "flex",
                    gap: "5px",
                    alignItems: "center",
                    margin: "20px auto",
                    transition: "backgroundSize .3s linear",
                  }}
                >
                  <ArrowRightOutlinedIcon
                    sx={{
                      color: "#FFF",
                      fontSize: "20px",
                      marginLeft: "-8px",
                    }}
                  />
                  <Typography
                    variant="h3"
                    color={"#FFF"}
                    fontFamily={"Poppins"}
                    fontSize={"13px"}
                    fontWeight={"500"}
                  >
                    (+61)-489-988-404
                  </Typography>
                </NavLink>
                <NavLink
                  className={"HoverNavUnderline"}
                  to="mailto:info@edurescueau.com"
                  style={{
                    display: "flex",
                    gap: "5px",
                    alignItems: "center",
                    margin: "20px auto",
                    transition: "backgroundSize .3s linear",
                  }}
                >
                  <ArrowRightOutlinedIcon
                    sx={{
                      color: "#FFF",
                      fontSize: "20px",
                      marginLeft: "-8px",
                    }}
                  />
                  <Typography
                    variant="h3"
                    color={"#FFF"}
                    fontFamily={"Poppins"}
                    fontSize={"13px"}
                    fontWeight={"500"}
                  >
                    info@edurescueau.com
                  </Typography>
                </NavLink>
                <figure style={{ margin: "20px auto" }}>
                  <img alt="" src={images.footerLogOne} />
                </figure>
                <figure style={{ margin: "20px auto" }}>
                  <img alt="" src={images.footerLogTwo} />
                </figure>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={3}>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box>
                <Typography
                  variant="body1"
                  fontFamily={"Poppins"}
                  color="#FFF"
                  fontSize={"14px"}
                  fontWeight={"500"}
                  textAlign={"center"}
                  style={{ marginBottom:'30px'}}
                >
                  Copyright © 2025 EDU Rescue Australia || All Rights Reserved
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Footer;
