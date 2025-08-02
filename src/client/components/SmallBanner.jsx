import { Stack, Container, Box, Typography, Grid } from "@mui/material";
import { CustomButton } from "../../index";
import { Translate } from "@mui/icons-material";
import images from "../../image";

const SmallBanner = ({ Title, BannerImg, Description }) => {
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
            <Grid item lg={12} md={12} sm={12} xs={12} textAlign={'center'}>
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

              </Box>
            </Grid>
  
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default SmallBanner;
