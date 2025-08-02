import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";
import { Title } from "@mui/icons-material";
import { CustomButton } from "../..";

const Para = ({ Title, subTitle, Desp, ParaImg }) => {
  return (
    <>
      <Stack
        sx={{
          padding: "100px 0px",
          backgroundColor: "#FFF",
        }}
      >
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={6} lg={6} md={6} sm={5} xs={12}>
              <Box
                sx={{
                  position: "relative",
                }}
              >
                <img
                  alt=""
                  src={images.ParaShapeOne}
                  className="updown animate--zoom-in"
                  style={{ position: "absolute", left: "-80px", top: "-50px" }}
                />
                <Box sx={{}}>
                  <img
                    alt="PARA_SECTION"
                    src={ParaImg}
                    style={{ position: "relative", zIndex: 9 }}
                  />
                </Box>
              </Box>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={5} xs={12} m={"auto"}>
              <Box
                sx={{
                  position: "relative",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      backgroundColor: "rgba(10,185,156,.2)",
                      display: "inline-block",
                      height: "30px",
                      fontSize: "14px",
                      color: "#0057A3",
                      padding: "0 22px",
                      borderRadius: "5px",
                      fontWeight: "500",
                      lineHeight: "32px",
                      fontFamily: "Poppins",
                    }}
                  >
                    {subTitle}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#000",
                      fontWeight: "700",
                      fontFamily: "Poppins",
                      m: "15px auto",
                      textAlign:'left'
                    }}
                    fontSize={{
                      lg: "25px",
                      md: "25px",
                      sm: "20px",
                      xs: "22px",
                    }}
                  >
                    {Title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#333931",
                      fontWeight: "500",
                      fontFamily: "Poppins",
                    }}
                    fontSize={{
                      xl: "20px",
                      lg: "17px",
                      md: "17px",
                      sm: "15px",
                      xs: "18px",
                    }}
                  >
                    {Desp}
                  </Typography>
                  <CustomButton />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Para;
