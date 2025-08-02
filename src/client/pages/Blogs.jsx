import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Stack, Container, Box, Grid, Typography } from "@mui/material";
import { Helmet } from "react-helmet-async";
import SmallBanner from "../components/SmallBanner";
import images from "../../image";
import PaymentForm from "./PaymentForm";

const Blogs = () => {
  return (
    <>
      <Helmet>
        <title> EDU Rescue Australia - Terms & Conditions </title>
        <link rel="canonical" href="http://edurescueau.com/terms" />
        <meta
          name="description"
          content="EDU Rescue Australia - Terms & Conditions"
        />
      </Helmet>

      <SmallBanner Title="Terms & Conditions" BannerImg={images.HomeBanner} />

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
                <h2>Terms & Conditions</h2>

                <p>
                  EDU Rescue Australia urges all clients to carefully
                  review our terms and conditions before proceeding with an
                  order. By engaging our assignment writing services, you agree
                  to the following:
                </p>

                <h2>Service</h2>
                <p>
                  EDU Rescue Australia provides assistance solely for
                  research and reference purposes.
                </p>
                <p>
                  We strictly prohibit any actions that may result in plagiarism
                  or copyright infringement. Commercial use or distribution of
                  our papers, as well as claiming authorship, is not permitted.
                </p>
                <p>
                  We condemn cybercrime activities and require customers to
                  provide authentic information. False information will result
                  in strong action.
                </p>
                <p>
                  Placing an order constitutes formal agreement to our terms and
                  conditions. Our writers adhere to customer instructions.
                  Dissatisfied customers may request unlimited revisions or a
                  refund.
                </p>

                <h2>Privacy</h2>
                <p>
                  Customers must provide accurate information for seamless
                  service delivery.
                </p>
                <p>
                  We ensure 100% privacy and do not disclose personal
                  information to third parties.
                </p>

                <h2>Revision and Refund Policy</h2>
                <p>
                  We offer unlimited revisions at no extra cost for dissatisfied
                  customers. Refunds are available for low-quality or
                  unsatisfactory work.
                </p>

                <h2>Copyright</h2>
                <p>Customers receive full rights upon receiving their order.</p>
                <p>
                  Our services are intended for academic research only, and
                  commercial use is prohibited.
                </p>

                <h2>Payment</h2>
                <p>
                  Payments must be made through online banking, PayPal, Western
                  Union, cash, or debit/credit cards.
                </p>
                <p>Payment delays may result in service delays.</p>

                <h2>Non-plagiarized Work</h2>
                <p>
                  We deliver original, unique, and plagiarism-free work. Every
                  assignment undergoes plagiarism checks for premium quality.
                </p>

                <h2>Delivery</h2>
                <p>
                  Orders are delivered via email, so accurate email IDs are
                  necessary.
                </p>
                <p>
                  We ensure timely completion of assignments to meet deadlines.
                </p>
                <p>
                  Customers have 10 days to request revisions for discrepancies.
                </p>
                <p>
                  Please note, revisions are free for up to three instances.
                </p>
                <p>
                  We are not responsible for missed deadlines due to technical
                  issues.
                </p>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default Blogs;
