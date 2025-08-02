import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";
import { NavLink } from "react-router-dom";

const Service = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundColor: "#0057A32b",
          padding: "50px 0px",
        }}
      >
        <Container>
          <Grid container mb={"40px"}>
            <Grid item lg={12} md={12} sm={12} xs={12}>
              <Box>
                <Typography
                  variant="h2"
                  fontFamily={"Poppins"}
                  color={"#0E2A46"}
                  fontSize={{ lg: "25px", md: "25px", sm: "20px", xs: "22px" }}
                  textAlign={"center"}
                  fontWeight={"600"}
                >
                  Reliable Online Class Support and Exam Help Services
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item xl={4} lg={4} md={4} sm={4} xs={12}>
              <Box
                sx={{
                  backgroundColor: "#ffdec2",
                  position: "relative",
                  height: "203px",
                  borderRadius: "6px",
                  padding: "50px 20px",
                  textAlign: "center",
                  margin: "20px auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    height: "47px",
                    width: "45px",
                    left: 0,
                    top: "9px",
                    backgroundImage: `url(${images.ServiceTabEssay})`,
                  },
                }}
              >
                <NavLink to="online-essay-help">
                  <Typography
                    variant="h3"
                    fontSize={"16px"}
                    fontFamily={"Poppins"}
                    color={"#000"}
                    marginBottom={"10px"}
                    fontWeight={"600"}
                  >
                    Essay <br /> Writing
                  </Typography>
                  <img
                    loading="lazy"
                    alt="Black Arrow"
                    src={images.BlackArrowSvg}
style={{ width: '15%'}}
                  />
                </NavLink>
              </Box>

              <Box
                sx={{
                  backgroundColor: "#aee6ed",
                  position: "relative",
                  height: "203px",
                  borderRadius: "6px",
                  padding: "50px 20px",
                  textAlign: "center",
                  margin: "20px auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    height: "85px",
                    width: "91px",
                    left: 0,
                    bottom: "32px",
                    backgroundImage: `url(${images.WriteSvg})`,
                  },
                }}
              >
                <NavLink to="homework">
                  <Typography
                    variant="h3"
                    fontSize={"16px"}
                    fontFamily={"Poppins"}
                    color={"#000"}
                    marginBottom={"10px"}
                    fontWeight={"600"}
                  >
                    Proof Reading & <br /> Editing
                  </Typography>
                  <img
                    loading="lazy"
                    alt="Black Arrow"
                    src={images.BlackArrowSvg}
style={{ width: '15%'}}
                  />
                </NavLink>
              </Box>
            </Grid>

            <Grid item xl={4} lg={4} md={4} sm={4} xs={12}>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  position: "relative",
                  height: "423px",
                  borderRadius: "6px",
                  padding: "28px 20px",
                  textAlign: "center",
                  margin: "20px auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    height: "47px",
                    width: "45px",
                    left: 0,
                    top: "9px",
                    backgroundImage: `url(${images.ServiceTabEssay})`,
                  },
                }}
              >
                <NavLink to="online-assignment-help">
                  <Typography
                    variant="h3"
                    fontSize={"16px"}
                    fontFamily={"Poppins"}
                    color={"#000"}
                    marginBottom={"10px"}
                    fontWeight={"600"}
                  >
                    Assignment Writing <br /> Assistance
                  </Typography>
                  <img
                    loading="lazy"
                    alt="Black Arrow"
                    src={images.BlackArrowSvg}
style={{ width: '15%'}}
                  />
                </NavLink>
                <Box>
                  <figure>
                    <img alt="" src={images.CreativeSvg} />
                  </figure>
                </Box>
              </Box>
            </Grid>

            <Grid item xl={4} lg={4} md={4} sm={4} xs={12}>
              <Box
                sx={{
                  backgroundColor: "#aee6ed",
                  position: "relative",
                  height: "203px",
                  borderRadius: "6px",
                  padding: "50px 20px",
                  textAlign: "center",
                  margin: "20px auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    height: "65px",
                    width: "65px",
                    right: '50px',
                    bottom: "0",
                    backgroundImage: `url(${images.NoteSvg})`,
                  },
                }}
              >
                <NavLink to="thesis-help">
                  <Typography
                    variant="h3"
                    fontSize={"16px"}
                    fontFamily={"Poppins"}
                    color={"#000"}
                    marginBottom={"10px"}
                    fontWeight={"600"}
                  >
                    Admission Essays /SOP, <br /> Resume Writing
                  </Typography>
                  <img
                    loading="lazy"
                    alt="Black Arrow"
                    src={images.BlackArrowSvg}
style={{ width: '15%'}}
                  />
                </NavLink>
              </Box>

              <Box
                sx={{
                  backgroundColor: "#b7e6ff",
                  position: "relative",
                  height: "203px",
                  borderRadius: "6px",
                  padding: "50px 20px",
                  textAlign: "center",
                  margin: "20px auto",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    height: "85px",
                    width: "77px",
                    right: '30px',
                    bottom: "0",
                    backgroundImage: `url(${images.LSvg})`,
                  },
                }}
              >
                <NavLink to="research-proposal">
                  <Typography
                    variant="h3"
                    fontSize={"16px"}
                    fontFamily={"Poppins"}
                    color={"#000"}
                    marginBottom={"10px"}
                    fontWeight={"600"}
                  >
                    Research Report & <br /> Writing Help
                  </Typography>
                  <img
                    loading="lazy"
                    alt="Black Arrow"
                    src={images.BlackArrowSvg}
style={{ width: '15%'}}
                  />
                </NavLink>
              </Box>
            </Grid>

          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Service;
