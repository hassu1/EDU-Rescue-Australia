import { Stack, Box, Container, Grid, Typography, Button } from "@mui/material";
import images from "../../image";
import { NavLink } from "react-router-dom";

const items = [
  {
    title: "Essay",
    downloadLink: "/images/home/Essay.pdf",
    downloadName: "Essay_Pdf",
  },
  {
    title: "Research Proposal",
    downloadLink: "/images/home/Research_proposal_1.pdf",
    downloadName: "Research Proposal PDF",
  },
  {
    title: "Assignment",
    downloadLink: "/images/home/Assignment_1.pdf",
    downloadName: "Assignment PDF",
  },
  {
    title: "Research Proposal",
    downloadLink: "/images/home/Research_proposal_2.pdf",
    downloadName: "Research Proposal PDF",
  },
  {
    title: "Homework",
    downloadLink: "/images/home/Homework.pdf",
    downloadName: "Homework PDF",
  },
  {
    title: "Thesis",
    downloadLink: "/images/home/thesis.pdf",
    downloadName: "Thesis PDF",
  },
  {
    title: "Essay",
    downloadLink: "/images/home/Essay.pdf",
    downloadName: "Essay PDF",
  },
  {
    title: "Assignment",
    downloadLink: "/images/home/Assignment_2.pdf",
    downloadName: "Assignment PDF",
  },
  // Add more items as needed
];

const Sample = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundColor: "#0057A32b",
          position: "relative",
        }}
      >
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
              <Box
                sx={{
                  padding: "30px 0px",
                }}
              >
                <Typography
                  variant="h2"
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                  fontSize={"25px"}
                  lineHeight={"40px"}
                >
                  Explore Samples Crafted <br /> By Our Team Of <br />
                  Professionals
                </Typography>
                <Box
                  sx={{
                    width: { lg: "30%", md: "30%", sm: "30%", xs: "100%" },
                    height: "4px",
                    backgroundColor: "#d7a08f",
                    margin: "10px 0px",
                  }}
                />
                <Typography
                  variant="body1"
                  color={"#333931"}
                  fontWeight={"500"}
                  fontFamily={"Poppins"}
                  lineHeight={"30px"}
                  marginTop={"30px"}
                  marginBottom={"15px"}
                  textAlign={"justify"}
                  sx={{
                    hyphens: "auto",
                  }}
                >
                  Discover a showcase of exemplary work prepared by our team of
                  experts. Explore our diverse range of samples across various
                  subjects and types to gain insight into the quality and
                  expertise we bring to every project. Whether you're seeking
                  inspiration or evaluating our services, our samples offer a
                  glimpse into the caliber of work you can expect when you
                  choose us for your academic needs.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: {
                    lg: 'flex',
                    md: 'flex',
                    sm: 'flex',
                    xs: 'block'
                  },
                  flexWrap: "wrap",
                  justifyContent: "space-evenly",
                  gap: "10px",
                  margin:{
                    xs: '15px auto'
                  }
                }}
              >
                {items.map((index, key) => (
                  <Box
                    sx={{
                      display: "flex",
                      gap: "20px",
                      margin: {
                        xs: '20px auto'
                      }
                    }}
                    key={key}
                  >
                    <figure>
                      <img alt="" src={images.CopySvg} />
                    </figure>
                    <Box component={"div"}>
                      <Typography
                        variant="h3"
                        color={"#0E2A46"}
                       fontSize={{
                        lg: '10px',
                        md: '10px',
                        sm: '13px',
                        xs: '20px'
                       }}
                        fontWeight={"600"}
                        fontFamily={"Poppins"}
                      >
                        {index.title}
                      </Typography>
                      <a
                        href={index.downloadLink}
                        download={index.downloadName}
                      >
                        <Typography
                          variant="h5"
                          color={"#0E2A46"}
                          fontSize={"15px"}
                          fontWeight={"500"}
                          fontFamily={"Poppins"}
                          marginTop={"7px"}
                        >
                          Download Sample
                        </Typography>
                      </a>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
            <Grid item xl={5} lg={5} md={5} sm={5} xs={12}>
              <Box
                sx={{
                  backgroundColor: "#FFF",
                  border: "1px solid #ecece4",
                  margin: "0 auto 10%",
                  position: "relative",
                  height: "100%",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  width: "unset",
                  textAlign: "center",
                  padding: "30px",
                }}
              >
                <figure>
                  <img alt="" src={images.AboutSample} />
                </figure>

                <Typography
                  variant="h3"
                  color={"#000"}
                  fontFamily={"Poppins"}
                  fontWeight={"600"}
                  fontSize={"14px"}
                  textAlign={"center"}
                >
                  100% satisfaction guarantee
                </Typography>
                <Typography
                  variant="body1"
                  color={"#333931"}
                  fontFamily={"Poppins"}
                  fontWeight={"400"}
                  fontSize={"17px"}
                >
                  If you are not 100% satisfied with the outcome, we will make
                  it up to you or refund the payment.
                </Typography>
                <NavLink to={'javascript:void(Tawk_API.toggle())'}>
                <Button
                  sx={{
                    backgroundColor: "#0057A3",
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
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Sample;
