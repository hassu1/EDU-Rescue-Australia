import { Stack, Container, Box, Typography, Grid } from "@mui/material";
import { CustomButton } from "../../index";
import { Translate } from "@mui/icons-material";
import images from "../../image";

const Banner = ({ Title, BannerImg, Description }) => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${BannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundAttachment: "fixed",
          paddingTop: {
            lg: '200px',
            md: '200px',
            sm: '100px',
            sm: '10px'
          },
          marginTop: {
            lg: "-14.2rem",
            md: "-14.2rem",
            sm: "-14.2rem",
            xs: "0",
          },
        }}
      >
        <Container>
          <Grid container spacing={2} m={"auto"}>
            <Grid item lg={6} md={6} sm={6} xs={12}>
              <Box
                sx={{
                  padding:{
                    lg: '98px 0px 40px 0px',
                    md: '98px 0px 40px 0px',
                    sm: '30px 0px 20px 0px',
                    xs: '10px 0px'
                  }
                }}
              >
                <Typography
                  variant="h1"
                  color="black"
                  fontSize={{ lg: "35px", md: "30px", sm: "25px", xs: "25px" }}
                  fontFamily={"Poppins, sans-serif"}
                  fontWeight={"600"}
                  mb="15px"
                  mt="15px"
                >
                  {Title}
                </Typography>
                <Typography
                  variant="body1"
                  fontSize={{ lg: "16px", md: "14px", sm: "12px", xs: "20px" }}
                  color="black"
                  fontFamily={"Poppins, sans-serif"}
                  textAlign={"left"}
                  m={"20px auto"}
                >
                  {Description}
                </Typography>
                <CustomButton />
                {/* <Box m={'10px auto'}>
                    <img alt="" src={images.HomeShapeDots} className="three_60"  style={{ filter : 'hue-rotate(-145deg)' }}/>
                </Box> */}
              </Box>
            </Grid>
            <Grid item lg={6} md={6} sm={6} xs={12}>
                  <Box sx={{
                    position: 'relative',
                    padding:0
                  }}>
                      <Box sx={{
                        // transform: 'translateX(50px)',
                        marginTop: '-2rem'
                      }}>
                          <img alt="" src={images.HeroGirl}  style={{
                            position: 'relative',
                            zIndex:2,
                            maxHeight: 'inherit',
                          }}/>
                          <Box sx={{
                            position: 'absolute',
                            top: -2,
                            filter : 'hue-rotate(-145deg)'
                          }}>
                          <img alt="" src={images.HomeShapeCircle}  style={{
                            maxHeight: 'inherit',
                            filter : 'hue-rotate(-145deg)'
                          }}/>
                          </Box>
                      </Box>
                  </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Banner;
