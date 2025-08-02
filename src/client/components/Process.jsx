import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import images from "../../image";

const process = [
    {
        subTitle: 1,
        Title: "Share Your Requirements",
        Desp: "Our dedicated assignment helpers are committed to helping you achieve academic excellence. Provide your details, and our representative will reach out to discuss your needs and deadlines."
    },
    {
        subTitle: 2,
        Title: "Make Secure Payments",
        Desp:"Our online assignment help service is budget-friendly. We offer the most competitive rates in the industry, and we accept all major payment methods, including credit/debit cards.",
    },
    {
        subTitle: 3,
        Title: "Receive Your Assignments",
        Desp:"With our team of skilled and experienced assignment help experts and editors, rest assured that your assignments will meet the highest quality standards. Enjoy up to 15 days of extensive revisions at no extra cost, submit your top-notch assignments and secure the grades you deserve.",
    }
]

const Process = () => {
  return (
    <>
      <Stack
        sx={{
          padding: "30px 0px",
          backgroundColor: "#FFF",
        }}
      >
        <Container>
          <Grid container>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box>
                <Typography
                  variant="h2"
                  color={"#000"}
                  fontSize={"25px"}
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  Expert Assignment Assitance In Just Three Simple Steps
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container m={"50px auto"}>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12} m={"auto"}>
              <Box m={"auto"}>
                <figure>
                  <img alt="" src={images.Process} style={{ width: "90%" , clipPath:'circle()' }} />
                </figure>
              </Box>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12} m={"auto"}>
            {
                    process.map((item,key) => (
              <Box
                sx={{
                  display: "flex",
                  gap: 0,
                  marginBottom: "1.8rem",
                }}
                key={key}
              >
              
                      
                         <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#0057A32b",
                    width: "35%",
                    height: "89px",
                    borderRadius: "10px 10px 0px 10px",
                  }}
                  key={key}
                >
                  {item.subTitle}
                </Box>
                <Box
                  sx={{
                    backgroundColor: "#D9ECF2",
                    borderRadius: "10px",
                    padding: "10px",
                    marginTop: "1.2rem",
                  }}
                >
                  <Typography
                    variant="h3"
                    color={"#0E2A46"}
                    fontSize={"23px"}
                    fontWeight={"600"}
                    fontFamily={"Poppins"}
                  >
                     {item.Title}
                  </Typography>
                  <Typography
                    variant="body1"
                    color={"#333333"}
                    fontSize={"15px"}
                    fontWeight={"400"}
                    fontFamily={"Poppins"}
                  >
                    {item.Desp}
                  </Typography>
                </Box>
                    
              
              </Box>
                    ))
                }
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Process;
