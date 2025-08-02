import { Stack, Box, Container, Grid, Typography, Button } from "@mui/material";
import images from "../../image";
import { NavLink } from "react-router-dom";
import { CustomButton } from "../..";

const Cta = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${images.CtaBackground})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          height: "100%",
          position: "relative",
          padding: "60px 0px",
          zIndex: 2,
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "100%",
            opacity: 0.85,
            backgroundColor: "#0e2a46",
            zIndex: -1,
          },
        }}
      >
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
              <Box textAlign={"center"}>
                <Typography
                  variant="h2"
                  color={"#FFF"}
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                  fontSize={"35px"}
                >
                  Contact Us Now
                </Typography>
                <NavLink to="tel:+61489988404">
                  <Typography
                    variant="h2"
                    color={"#FFF"}
                    fontFamily={"Poppins"}
                    fontWeight={"600"}
                    fontSize={"35px"}
                    m={"30px auto"}
                  >
                    (+61)-489-988-404
                  </Typography>
                </NavLink>

                <NavLink to={'javascript:void(Tawk_API.toggle())'}>
                     <Button
                  sx={{
                    backgroundColor: "#FF6B00",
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
                  Live Chat
                </Button>
                </NavLink>
               
              </Box>
              <Box sx={{
                position:'absolute',
                top:0,
                right:0
              }}>
                    <figure>
                        <img alt="" src={images.CtaShapeOne} className="NoneN" style={{ filter : 'hue-rotate(-145deg)'}}  />
                    </figure>
              </Box>
              <Box sx={{
                position:'absolute',
                top:0,
                right:0
              }}>
                    <figure>
                        <img alt="" src={images.CtaShapeTwo}  className="NoneN" style={{ filter : 'hue-rotate(-145deg)'}} />
                    </figure>
              </Box>
              <Box sx={{
                position:'absolute',
                top:'30px',
                left:'55px'
              }}>
                    <img alt="" src={images.CtaShapeThree} className="three_60" style={{ filter : 'hue-rotate(-145deg)'}} />
                </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Cta;
