import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";

const ServiceProjects = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${images.ServiceProjectBG})`,
          padding: "50px 0px",
          backgroundPosition: "50%",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          overflow: "visible",
          position: "relative",
        }}
      >
        <Container>
          <Grid container>
            <Grid item lg={12}>
              <Typography
                variant="h2"
                fontFamily={"Poppins"}
                fontWeight={"600"}
                fontSize={"25px"}
                lineHeight={"40px"}
              >
                Recently Handed <br /> Projects
              </Typography>
              <Box
                sx={{
                  width: { lg: "30%", md: "30%", sm: "30%", xs: "100%" },
                  height: "4px",
                  backgroundColor: "#d7a08f",
                  margin: "15px 0px 50px 0px",
                }}
              />
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xl={8} lg={8} md={8} sm={8} xs={12}>
              <Grid container>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      width: {
                        lg: "72%",
                        md: "72%",
                        sm: "72%",
                        xs: '100%',
                      },
                      marginBottom: {
                        lg: "5.5rem",
                        md: "5.5rem",
                        sm: "5.5rem",
                        xs: "3.5rem"
                      },
                      "&::before": {
                        content: '""',
                        backgroundColor: "#ffdabb",
                        borderRadius: "50%",
                        display: "inline-block",
                        height: "70px",
                        left: "-24px",
                        position: "absolute",
                        top: "-16px",
                        width: "70px",
                        zIndex: -1,
                      },
                    }}
                  >
                    <Typography
                      variant="body1"
                      fontSize={"15px"}
                      fontWeight={"200"}
                      fontFamily={"Poppins"}
                      lineHeight={"24px"}
                      zIndex={1}
                    >
                      Successfully completed a project on renewable energy
                      systems design, showcasing expertise in sustainable
                      engineering solutions.
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      width: {
                        lg: "72%",
                        md: "72%",
                        sm: "72%",
                        xs: '100%',
                      },
                      marginBottom: {
                        lg: "5.5rem",
                        md: "5.5rem",
                        sm: "5.5rem",
                        xs: "3.5rem"
                      },
                      "&::before": {
                        content: '""',
                        backgroundColor: "#ffdabb",
                        borderRadius: "50%",
                        display: "inline-block",
                        height: "70px",
                        left: "-24px",
                        position: "absolute",
                        top: "-16px",
                        width: "70px",
                        zIndex: -1,
                      },
                    }}
                  >
                    <Typography
                      variant="body1"
                      fontSize={"15px"}
                      fontWeight={"200"}
                      fontFamily={"Poppins"}
                      lineHeight={"24px"}
                      zIndex={1}
                    >
                      Successfully completed a project on renewable energy
                      systems design, showcasing expertise in sustainable
                      engineering solutions.
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                       width: {
                        lg: "72%",
                        md: "72%",
                        sm: "72%",
                        xs: '100%',
                      },
                      marginBottom: {
                        lg: "5.5rem",
                        md: "5.5rem",
                        sm: "5.5rem",
                        xs: "3.5rem"
                      },
                      "&::before": {
                        content: '""',
                        backgroundColor: "#ffdabb",
                        borderRadius: "50%",
                        display: "inline-block",
                        height: "70px",
                        left: "-24px",
                        position: "absolute",
                        top: "-16px",
                        width: "70px",
                        zIndex: -1,
                      },
                    }}
                  >
                    <Typography
                      variant="body1"
                      fontSize={"15px"}
                      fontWeight={"200"}
                      fontFamily={"Poppins"}
                      lineHeight={"24px"}
                      zIndex={1}
                    >
                      Successfully completed a project on renewable energy
                      systems design, showcasing expertise in sustainable
                      engineering solutions.
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                       width: {
                        lg: "72%",
                        md: "72%",
                        sm: "72%",
                        xs: '100%',
                      },
                      marginBottom: {
                        lg: "5.5rem",
                        md: "5.5rem",
                        sm: "5.5rem",
                        xs: "3.5rem"
                      },
                      "&::before": {
                        content: '""',
                        backgroundColor: "#ffdabb",
                        borderRadius: "50%",
                        display: "inline-block",
                        height: "70px",
                        left: "-24px",
                        position: "absolute",
                        top: "-16px",
                        width: "70px",
                        zIndex: -1,
                      },
                    }}
                  >
                    <Typography
                      variant="body1"
                      fontSize={"15px"}
                      fontWeight={"200"}
                      fontFamily={"Poppins"}
                      lineHeight={"24px"}
                      zIndex={1}
                    >
                      Successfully completed a project on renewable energy
                      systems design, showcasing expertise in sustainable
                      engineering solutions.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xl={4} lg={4} md={4} sm={4} xs={12}>
                <Box sx={{
                    position:'relative',
                    display:'inline-block',
                    marginTop:{
                        xl:'-25%',
                        lg: '-25%',
                        md:'-25%',
                        sm: '-25%',
                        xs: '0'
                    },
                    "&::after":{
                        content: '""',
                        position:"absolute",
                        backgroundColor:"#FFCFC8",
                        opacity:1,
                        width:'82%',
                        height:"77%",
                        top:0,
                        left:'64px',
                        zIndex:0,
                        borderRadius:'100%'
                    }
                }}>
                    <figure>
                        <img alt="" src={images.serviceProjectWomen} style={{ position:'relative', zIndex:1}} />
                    </figure>
                </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default ServiceProjects;
