import { Stack, Box, Container, Grid, Typography, Button } from "@mui/material";
import { NavLink } from "react-router-dom";
const ServicePara = () => {
  return (
    <>
      <Stack
        sx={{
          padding: "50px 0px",
          backgroundColor: "#FFF",
        }}
      >
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={6} md={6} lg={6} sm={6} xs={12}>
              <Box
                sx={{
                  padding: "10px 0px",
                }}
              >
                <Typography
                  variant="h2"
                  color={"#0E2a46"}
                  fontSize={"30px"}
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                >
                  We Offer: Complimentary Plagiarism Reports
                </Typography>
                <Typography
                  variant="body1"
                  fontFamily={"Poppins"}
                  fontSize={"15px"}
                  fontWeight={"400"}
                  color={"#333931"}
                  marginTop={"20px"}
                >
                  Concerned about unintentional plagiarism? Request free
                  plagiarism reports for your assignment solutions. We
                  exclusively rely on our team of genuine assignment experts,
                  ensuring 100% original content, free from external sources.
                </Typography>

                <NavLink to="tel:+1111111">
                  <Button
                    sx={{
                      backgroundColor: "#0057A3",
                      color: "#FFF",
                      fontWeight: "500",
                      lineHeight: "54px",
                      transition: ".4s",
                      borderRadius: "5px",
                      height: "45px",
                      marginTop: "20px",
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
                    (+61)-1-1111-1111
                  </Button>
                </NavLink>
              </Box>
            </Grid>
            <Grid item xl={6} md={6} lg={6} sm={6} xs={12}>
              <Box
                sx={{
                  padding: "10px 0px",
                }}
              >
                <Typography
                  variant="h2"
                  color={"#0E2a46"}
                  fontSize={"30px"}
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                >
                  Revision At No Extra Cost
                </Typography>
                <Typography
                  variant="body1"
                  fontFamily={"Poppins"}
                  fontSize={"15px"}
                  fontWeight={"400"}
                  color={"#333931"}
                  marginTop={"20px"}
                >
                  With our efficient quality assurance process, we boast a
                  99.99% satisfaction rate worldwide. In the rare instance you
                  require adjustments to your assignment, enjoy unlimited
                  revisions at no additional charge. Your satisfaction is our
                  priority.
                </Typography>

                <Button
                  sx={{
                    backgroundColor: "#0057A3",
                    color: "#FFF",
                    fontWeight: "500",
                    lineHeight: "54px",
                    transition: ".4s",
                    borderRadius: "5px",
                    height: "45px",
                    marginTop: "20px",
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
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default ServicePara;
