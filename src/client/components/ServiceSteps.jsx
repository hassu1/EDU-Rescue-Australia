import { Stack, Box, Container, Grid, Typography, Button } from "@mui/material";

const serviceStepss = [
    {
        subTitle: 1,
        bgColor: "#f6f6f3",
        color: '#ecece4',
        textColor:"#acacab",
        Title: "Share Your Assignment Details and Deadline",
        Desp: "Reach out to our friendly support team, provide assignment details and deadlines. We ensure timely delivery of your perfect assignment."
    },
    {
        subTitle: 2,
        bgColor: "#ECECE4",
        color: '#e0e0de',
        textColor:"#acacab",
        Title: "Find Your Expert in Less Than 30 Seconds",
        Desp: "Our efficient matching system swiftly connects you with the ideal expert for your requirements."
    },
    {
        subTitle: 3,
        bgColor: "#CECCC9",
        color: '#acacab',
        textColor:"#ecece4",
        Title: "Secure Your Transaction with a Balance Top-Up",
        Desp: "For a secure transaction, top up your balance. Funds are released to the expert only upon your satisfaction."
    },
    {
        subTitle: 4,
        bgColor: "#ACACAB",
        color: '#8b8b8b',
        textColor:"#FFF",
        Title: "Review Your Assignment",
        Desp: "Review the final recommendations. Need more? Our customer care team ensures your complete satisfaction."
    },
]

const ServiceSteps = () => {
  return (
    <>
      <Stack
        sx={{
          backgroundColor: "#FFF",
          padding: "50px 0px",
        }}
      >
        <Container>
          <Grid container>
            <Grid
              item
              lg={12}
              md={12}
              sm={12}
              xs={12}
              m={"auto"}
              textAlign={"center"}
            >
              <Typography
                variant="h2"
                fontFamily={"Poppins"}
                fontWeight={"600"}
                fontSize={"25px"}
                lineHeight={"40px"}
              >
                Pro Aussie Experts: Connecting Students <br /> With
                Professionals
              </Typography>
              <Box
                sx={{
                  width: { lg: "30%", md: "30%", sm: "30%", xs: "100%" },
                  height: "4px",
                  backgroundColor: "#d7a08f",
                  margin: "30px auto",
                }}
              />
            </Grid>
          </Grid>
          <Grid container >
          
              {
                serviceStepss.map(( item,key) => (

                    <Grid
                    item
                    xl={3}
                    lg={3}
                    md={6}
                    sm={6}
                    xs={12}
                    m={"auto"}
                    key={key}
                  >

                    <Box sx={{
                        backgroundColor:`${item.bgColor}`,
                        padding: "30px",
                        height:"25rem",
                        position:"relative"
                    }}
                    key={key}
                    >
                            <Typography variant="h3" fontFamily={'Poppins'} fontWeight={'500'} sx={{
                                fontSize:'83px',
                                lineHeight:'112px',
                                position:'relative',
                                color:`${item.textColor}`,
                                zIndex:1111,
                                "&::before":{
                                    content: '""',
                                    backgroundColor:`${item.color}`,
                                    borderRadius:"50%",
                                    bottom:"10px",
                                    display:"block",
                                    height:"55px",
                                    left:"-5px",
                                    position:"absolute",
                                    width:"55px",
                                    zIndex:-1
                                }
                            }}>
                                    {item.subTitle}
                            </Typography>
    
                            <Typography variant="h4" fontFamily={'Poppins'} fontWeight={'500'} sx={{
                                fontSize:'18px',
                                position:'relative',
                                color:'#000',
                                zIndex:1111,
                                margin:"20px auto"
                            }}>
                                    {item.Title}
                            </Typography>
                            <Typography variant="body1" fontFamily={'Poppins'} fontWeight={'500'} sx={{
                                fontSize:'15px',
                                position:'relative',
                                color:'#1c1819',
                                zIndex:1111,
                                margin:"20px auto",
                                lineHeight:'21px',
                                textAlign:'left'
                            }}>
                                    {item.Desp}
                            </Typography>
                    </Box>

            
            </Grid>
        ))
    }

                    <Box sx={{ display:'flex', justifyContent:'center', margin:'auto', marginTop:'50px', marginBottom:'10px'}}>
                        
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
                    </Box>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default ServiceSteps;
