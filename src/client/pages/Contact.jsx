import { Helmet } from "react-helmet-async";
import images from "../../image";
import {
  Para,
  Service,
  SmallBanner,
  Stats,
  Subjects,
  Testimonal,
  Form,
} from "../../index";
import { Container, Box, Grid, Typography } from "@mui/material";
import { Email, LocationCityOutlined, PhoneCallback } from "@mui/icons-material";

const Contact = () => {
  return (
    <>
     <Helmet>
      <title>Contact Us | EDU Rescue Australia</title>
      <link rel="canonical" href="https://edurescueau.com/contact-us" />
      <meta 
        name="description" 
        content="Get in touch with EDU Rescue Australia for expert academic assistance. We're here to help with assignments, online classes, and exams—reach out today!" 
      />
    </Helmet>

      <SmallBanner Title="Contact Us" BannerImg={images.HomeBanner} />
      <div className="it-contact__area pt-120 pb-120">
        <Container>
          <div className="it-contact__wrap fix z-index-3 p-relative">
            <div className="it-contact__shape-1 d-none d-xl-block">
              <img src="assets/img/contact/shape-2-1.png" alt="" />
            </div>
         
          <Grid container spacing={2}>
            <Grid item xl={7} md={7} lg={7} sm={6} xs={12}>
              <div className="it-contact__right-box">
                <div className="it-contact__section-box pb-20">
                  <h4 className="it-contact__title pb-15">Get In Touch</h4>
                  <p>
                    Reach out to us today! Whether you have questions, feedback,
                    or need assistance, our team is here to help. Contact us via
                    the form below or through email and phone. We look forward
                    to assisting your.{" "}
                  </p>
                </div>
                <div className="it-contact__content mb-55">
                  <ul>
                    <li>
                      <div className="it-contact__list d-flex align-items-start">
                        <div className="it-contact__icon">
                          <span>
                            <Email />
                          </span>
                        </div>
                        <div className="it-contact__text">
                          <span>Email Address</span>
                          <a href="mailto:info@edurescueau.com">
                            info@edurescueau.com
                          </a>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="it-contact__list d-flex align-items-start">
                        <div className="it-contact__icon">
                          <span>
                           <PhoneCallback />
                          </span>
                        </div>
                        <div className="it-contact__text">
                          <span>Phone Number</span>
                          <a href="tel:+11111111">(+11)-1-111-1111</a>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </Grid>

            <Grid item xl={5} md={5} lg={5} sm={5} xs={12}>
              <Form id="bannerForm" />
            </Grid>
          </Grid>

           </div>
        </Container>
      </div>
    </>
  );
};

export default Contact;
