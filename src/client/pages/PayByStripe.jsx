import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Stack, Container, Box, Grid, Typography } from "@mui/material";
import { Helmet } from "react-helmet-async";
import SmallBanner from "../components/SmallBanner";
import images from "../../image";
import PaymentForm from "./PaymentForm";


const PayByStripe = () => {



  return (
    <>
          <Helmet>
            <title> EDU Rescue Australia - Privacy Policy </title>
            <link
            rel="canonical"
            href="http://edurescueau.com/privacy-policy"
            />
            <meta
            name="description"
            content="EDU Rescue Australia - Privacy Policy"
            />
        </Helmet> 

        <SmallBanner Title="Privacy Policy" BannerImg={images.HomeBanner} />

        <Stack
        sx={{
          padding: "50px 0px",
          backgroundColor: "white",
        }}
      >
        <Container sx={{ margin: "auto" }}>
          <Grid container spacing={2} margin={"auto"}>
            <Grid item lg={12} md={12} sm={12} xs={12}>
            <Box>
              <h2>Privacy Policy</h2>
              <p>We are dedicated to offering top-tier services to our clients. Upholding customer satisfaction is our priority, which is why we have established a robust privacy policy. Please review it below.</p>
              <h2>Protection of Personal Information</h2>
              <p>In accordance with our policy, we collect certain personal details from clients such as name, contact information, email address, location, and sometimes institutional affiliation. This information facilitates the seamless delivery of our services. Rest assured, all personal data is treated with utmost confidentiality.</p>

                <h2>Secure Payment Transactions</h2>
              <p>All financial data, including PIN codes and passwords, undergoes complete encryption, rendering it inaccessible to us, including our customer service representatives. Clients can trust that their account details are safeguarded against any form of misuse.</p>

                <h2>Commitment to Quality</h2>
              <p>Our assignments are delivered with impeccable quality and zero plagiarism. We source information from credible sources that align with academic standards.</p>

              <h2>Safety Protocols
</h2>
              <p>We employ stringent security measures to prevent unauthorized access to data. Our website is meticulously designed and managed to mitigate any potential hacking risks. Customer information provided through our website remains inaccessible to third parties.</p>

                 <h2>Dedicated Customer Support</h2>
              <p>To uphold customer privacy, we enforce a strict policy prohibiting direct communication between clients and writers. Only designated personnel from our customer support department are authorized to engage with clients.</p>
            </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  )
}

export default PayByStripe
