import React, { useRef } from "react";
import Slider from "react-slick";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import images from "../../image";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";

const teststi = [
  {
    name: "Sarah M",
    desp: "I was struggling with my assignments until I found EDU Rescue Australia. Their team was incredibly helpful, and the quality of work exceeded my expectations. I highly recommend their services!",
  },
  {
    name: "James L.",
    desp: "As a busy student, I needed reliable assignment assistance that wouldn't break the bank. EDU Rescue Australia delivered exactly that. Their quick response time and affordable prices made all the difference for me.",
  },
  {
    name: "Emily K",
    desp: "I was skeptical about online assignment help services, but EDU Rescue Australia proved me wrong. Their experts provided me with personalized support and guidance, resulting in top-notch assignments and improved grades.",
  },
  {
    name: "Daniel H",
    desp: "I can't thank EDU Rescue Australia enough for their assistance. The revisions they offered helped me refine my assignments to perfection, and their commitment to quality truly sets them apart. I'll definitely be using their services again!",
  },
  {
    name: "Jessica W.",
    desp: "EDU Rescue Australia has been a lifesaver for me. Their team was always available to address my concerns, and their professionalism and dedication made the entire process stress-free. I'm grateful for their help in achieving academic success.",
  },
];

const PrevButton = (props) => {
  const { className, onClick } = props;
  return (
    <button className="customButt left top" onClick={onClick}>
      <ArrowBackOutlinedIcon />
    </button>
  );
};

const NextButton = (props) => {
  const { className, onClick } = props;
  return (
    <button className="customButt top" onClick={onClick}>
      <ArrowForwardOutlinedIcon />
    </button>
  );
};

const Testimonial = () => {
  const mainSlider = useRef(null);
  const navSlider = useRef(null);

  const mainSliderSettings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevButton />, // Use custom previous button component
    nextArrow: <NextButton />, // Use custom next button component
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 480, settings: { arrows: false, slidesToShow: 1 } },
    ],
    afterChange: (index) => {
      // Change the active slide of the navigation slider
      navSlider.current.slickGoTo(index);
    },
  };

  const navSliderSettings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    arrows: false,
    focusOnSelect: true,
    centerPadding: "0",
    vertical: true,
    verticalSwiping: true,
    centerMode: true,
    speed: 1000,
    asNavFor: mainSlider.current, // Synchronize with the main slider
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 480, settings: { arrows: false, slidesToShow: 1 } },
    ],
  };

  return (
    <>
      <Stack
        sx={{
          backgroundImage: `url(${images.HomeBanner})`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          padding: "50px 0px",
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
          <Box
            sx={{
              backgroundColor: "#0E2A46",
              padding: "80px 50px",
            }}
          >
            <Grid container spacing={2}>
              <Grid
                item
                xl={3}
                lg={3}
                md={3}
                sm={3}
                xs={12}
                m={"auto"}
                justifyContent={"center"}
              >
                <Slider
                  {...navSliderSettings}
                  ref={navSlider}
                  className="nav-slider"
                >
                  <Box>
                    <img src={images.S} alt="" style={{ margin: "auto" , filter: 'hue-rotate(-142deg)' }} />
                  </Box>
                  <Box>
                    <img src={images.J} alt="" style={{ margin: "auto" , filter: 'hue-rotate(-142deg)' }} />
                  </Box>
                  <Box>
                    <img src={images.E} alt="" style={{ margin: "auto" , filter: 'hue-rotate(-142deg)' }} />
                  </Box>
                  <Box>
                    <img src={images.D} alt="" style={{ margin: "auto" , filter: 'hue-rotate(-142deg)' }} />
                  </Box>
                  <Box>
                    <img src={images.J} alt="" style={{ margin: "auto" , filter: 'hue-rotate(-142deg)' }} />
                  </Box>
                  {/* Add more nav slides as needed */}
                </Slider>
              </Grid>
              <Grid item xl={9} lg={9} md={9} sm={9} xs={12} m={"auto"}>
                <Slider
                  {...mainSliderSettings}
                  className="it-testimonial-slide-active"
                  ref={mainSlider}
                >
                  {teststi.map((item, key) => (
                    <Box key={key}>
                      <Typography
                        variant="h4"
                        color={"#FFF"}
                        fontFamily={"Poppins"}
                        textTransform={"capitalize"}
                        fontSize={"23px"}
                        fontWeight={"700"}
                        margin={"10px auto"}
                      >
                        {item.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        fontSize={"15px"}
                        color={"#FF6B00"}
                        fontWeight={"500"}
                        margin={"5px auto"}
                        textTransform={"uppercase"}
                        display={"inline-block"}
                        fontFamily={"Poppins"}
                      >
                        happy customer
                      </Typography>
                      <Typography
                        variant="body1"
                        fontFamily={"Poppins"}
                        color={"#FFF"}
                        fontSize={"17px"}
                        lineHeight={"30px"}
                        fontWeight={"400"}
                        paddingRight={{
                          lg: "50px",
                          md: "50px",
                          sm: "50px",
                          xs: "0px",
                        }}
                      >
                        {item.desp}
                      </Typography>
                    </Box>
                  ))}
                </Slider>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Stack>
    </>
  );
};

export default Testimonial;
