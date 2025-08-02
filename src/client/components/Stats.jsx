import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";
import EngineeringIcon from "@mui/icons-material/Engineering";
import ClassIcon from '@mui/icons-material/Class';
import ThumbUpOffAltOutlinedIcon from '@mui/icons-material/ThumbUpOffAltOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';

const Stats = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${images.StatsBg})`,
          backgroundPosition: "top center",
          padding: "60px 0px",
          position: "relative",
          zIndex: 5,
        }}
      >
        <Container>
          <Box
            sx={{
              backgroundColor: '#0E2A46',
              // backgroundImage: `url(${images.StatsBGG})`,
              padding: "55px 70px",
              padding: {
                lg: "55px 70px",
                md:"55px 70px",
                sm: "55px 70px",
                xs: "55px 20px",
              },
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              marginTop: "-7rem",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    gap: "20px",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      height: "78px",
                      width: "78px",
                      lineHeight: "89px",
                      textAlign: "center",
                      display: "inline-block",
                      backgroundColor: "#FFF",
                      color: "#0E2A46",
                      fontSize: "25px",
                    }}
                  >
                    <EngineeringIcon color="#0E2A46" fontSize="25px" />
                  </Box>
                  <Box>
                    <Typography
                      variant="h2"
                      fontSize={"25px"}
                      fontWeight={"600"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      3k+
                    </Typography>
                    <Typography
                      variant="h2"
                      fontSize={"12px"}
                      fontWeight={"400"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      Successfully Trained
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    gap: "20px",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      height: "78px",
                      width: "78px",
                      lineHeight: "89px",
                      textAlign: "center",
                      display: "inline-block",
                      backgroundColor: "#FFF",
                      color: "#0E2A46",
                      fontSize: "25px",
                    }}
                  >
                    <ClassIcon color="#0E2A46" fontSize="25px" />
                  </Box>
                  <Box>
                    <Typography
                      variant="h2"
                      fontSize={"25px"}
                      fontWeight={"600"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      15k+
                    </Typography>
                    <Typography
                      variant="h2"
                      fontSize={"12px"}
                      fontWeight={"400"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      Classes Completed
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    gap: "20px",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      height: "78px",
                      width: "78px",
                      lineHeight: "89px",
                      textAlign: "center",
                      display: "inline-block",
                      backgroundColor: "#FFF",
                      color: "#0E2A46",
                      fontSize: "25px",
                    }}
                  >
                    <ThumbUpOffAltOutlinedIcon color="#0E2A46" fontSize="25px" />
                  </Box>
                  <Box>
                    <Typography
                      variant="h2"
                      fontSize={"25px"}
                      fontWeight={"600"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                     97K+
                    </Typography>
                    <Typography
                      variant="h2"
                      fontSize={"12px"}
                      fontWeight={"400"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                    Satisfaction Rate
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    gap: "20px",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      height: "78px",
                      width: "78px",
                      lineHeight: "89px",
                      textAlign: "center",
                      display: "inline-block",
                      backgroundColor: "#FFF",
                      color: "#0E2A46",
                      fontSize: "25px",
                    }}
                  >
                    <CollectionsBookmarkOutlinedIcon color="#0E2A46" fontSize="25px" />
                  </Box>
                  <Box>
                    <Typography
                      variant="h2"
                      fontSize={"25px"}
                      fontWeight={"600"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      102K+
                    </Typography>
                    <Typography
                      variant="h2"
                      fontSize={"12px"}
                      fontWeight={"400"}
                      fontFamily={"Poppins"}
                      color={"#FFF"}
                      marginBottom={"15px"}
                    >
                      Students Community
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Stack>
    </>
  );
};

export default Stats;
