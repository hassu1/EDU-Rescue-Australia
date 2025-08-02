import { Stack, Box, Container, Grid, Typography } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import images from "../../image";
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

const test = [
  {
    deliever: "Delivered 6 hours ago",
    expertId: "#588",
    subOne: "Current Affairs",
    subTwo: "Case Study",
  },
  {
    deliever: "Delivered 4 hours ago",
    expertId: "#589",
    subOne: "Psychology",
    subTwo: "Thesis",
  },
  {
    deliever: "Delivered 1 day ago",
    expertId: "#590",
    subOne: "Criminology",
    subTwo: "Report",
  },
  {
    deliever: "Delivered 12 hours ago",
    expertId: "#591",
    subOne: "Public Health",
    subTwo: "Report",
  },
  {
    deliever: "Delivered 16 hours ago",
    expertId: "#574",
    subOne: "Media Sciences",
    subTwo: "Thesis",
  },
  {
    deliever: "Delivered 18 hours ago",
    expertId: "#581",
    subOne: "Aviation Management",
    subTwo: "Case Study",
  },
];


const PrevButton = (props) => {
    const { className, onClick } = props;
    return (
      <button className="customButt leftS" onClick={onClick}>
        <ArrowBackOutlinedIcon />
      </button>
    );
  };
  
  const NextButton = (props) => {
    const { className, onClick } = props;
    return (
      <button className="customButt" onClick={onClick}>
        <ArrowForwardOutlinedIcon />
      </button>
    );
  };

var settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  prevArrow: <PrevButton />, // Use custom previous button component
  nextArrow: <NextButton />, // Use custom next button component
  responsive: [
    {
      breakpoint: 1300,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 900,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const Subjects = () => {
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
                  margin: "15px 0px 30px 0px",
                }}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item lg={12} md={12} sm={12} xs={12}>
              <Slider {...settings}>
                {test.map((item, key) => (
                  <Grid item lg={11} md={11} sm={11} xs={12} key={key}>
                    <Box
                      sx={{
                        backgroundColor: "#0057A32b",
                        padding: "40px",
                      }}
                      key={key}
                    >
                      <Typography
                        variant="h3"
                        fontFamily={"Poppins"}
                        fontWeight={"600"}
                        fontSize={"13px"}
                        color={"#0E2A46"}
                      >
                        {item.deliever}
                      </Typography>
                      <Box
                        sx={{
                          margin: "1rem 0",
                          color: "inherit",
                          border: 0,
                          borderTop: "1px solid",
                          opacity: 0.25,
                        }}
                      />
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          margin: "20px auto",
                        }}
                      >
                        <Typography
                          variant="h4"
                          fontFamily={"Poppins"}
                          fontWeight={"200"}
                          fontSize={"13px"}
                          color={"#0E2A46"}
                        >
                          Expert ID
                        </Typography>
                        <Typography
                          variant="body1"
                          fontFamily={"Poppins"}
                          fontWeight={"400"}
                          fontSize={"15px"}
                          color={"#0E2A46"}
                        >
                          {item.expertId}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          margin: "20px auto",
                        }}
                      >
                        <Typography
                          variant="h4"
                          fontFamily={"Poppins"}
                          fontWeight={"200"}
                          fontSize={"13px"}
                          color={"#0E2A46"}
                        >
                          Total Projectss
                        </Typography>
                        <Typography
                          variant="body1"
                          fontFamily={"Poppins"}
                          fontWeight={"400"}
                          fontSize={"15px"}
                          color={"#0E2A46"}
                        >
                          2756
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          margin: "20px auto",
                        }}
                      >
                        <Typography
                          variant="h4"
                          fontFamily={"Poppins"}
                          fontWeight={"200"}
                          fontSize={"13px"}
                          color={"#0E2A46"}
                        >
                          SatisFiction Rate:
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            margin: "0 0 1rem",
                            gap: "5px",
                          }}
                        >
                          <img alt="" height={"15px"} src={images.StarOrange} />
                          <img alt="" height={"15px"} src={images.StarOrange} />
                          <img alt="" height={"15px"} src={images.StarOrange} />
                          <img alt="" height={"15px"} src={images.StarOrange} />
                          <img alt="" height={"15px"} src={images.StarWhite} />
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          margin: "1rem 0",
                          color: "inherit",
                          border: 0,
                          borderTop: "1px solid",
                          opacity: 0.25,
                        }}
                      />
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          margin: "20px auto",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            margin: "0 0 1rem",
                            gap: "5px",
                          }}
                        >
                          <img
                            alt=""
                            height={"100%"}
                            src={images.SubjectIcon}
                          />
                        </Box>
                        <Typography
                          variant="h4"
                          fontFamily={"Poppins"}
                          fontWeight={"200"}
                          fontSize={"13px"}
                          color={"#0E2A46"}
                        >
                          {item.subOne}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          margin: "20px auto",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            margin: "0 0 1rem",
                            gap: "5px",
                          }}
                        >
                          <img
                            alt=""
                            height={"100%"}
                            src={images.SubjectIcon}
                          />
                        </Box>
                        <Typography
                          variant="h4"
                          fontFamily={"Poppins"}
                          fontWeight={"200"}
                          fontSize={"13px"}
                          color={"#0E2A46"}
                        >
                          {item.subTwo}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Slider>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Subjects;
