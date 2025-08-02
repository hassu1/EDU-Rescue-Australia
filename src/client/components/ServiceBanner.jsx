import { Stack, Container, Box, Typography, Grid } from "@mui/material";
import { CustomButton, Form } from "../../index";
import { Translate } from "@mui/icons-material";
import images from "../../image";

const ServiceBanner = ({ Title, BannerImg, Description, ULI }) => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${BannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundAttachment: "fixed",
          paddingTop: {
            lg: '150px',
            md: '150px',
            sm: '200px',
            xs: '10px'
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
            <Grid item lg={6} md={6} sm={6} xs={12} sx={{
              paddingLeft: {
                lg: '16px',
                md: '16px',
                sm: '16px',
                xs: '0'
              }
            }}>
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
               
                <ul>
                {ULI.split('<br>').map((line, index) => (
                    <li key={index} dangerouslySetInnerHTML={{ __html: line }} style={{ listStyle: 'inside' }} />
                ))}
                </ul>

                  
                <CustomButton />
             
              </Box>
            </Grid>
             <Grid item lg={6} md={6} sm={6} xs={12} sx={{
              paddingLeft: {
                lg: '16px',
                md: '16px',
                sm: '16px',
                xs: '0'
              }
            }}>
                 <Form id="bannerForm" />
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default ServiceBanner;
