import { Helmet } from "react-helmet-async";
import images from "../../image";
import { Para, Service, SmallBanner, Stats, Subjects, Testimonal } from "../../index";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | EDU Rescue Australia</title>
        <link rel="canonical" href="https://edurescueau.com/about-us" />
        <meta 
          name="description" 
          content="Learn more about EDU Rescue Australia — your trusted partner for online academic support, assignment help, class assistance, and exam preparation." 
        />
      </Helmet>
      <SmallBanner Title="About Us" BannerImg={images.HomeBanner} />
      <Para
        subTitle="Our About Us"
        Title="EDU Rescue Australia Is Driven By A Singular Mission"
        Desp="At EDU Rescue Australia, we're more than a name; we're a team dedicated to providing comprehensive academic solutions. With over a decade of experience, we understand the challenges students face, from complex topics to scarce resources. Our team of former professors, subject matter experts, and native writers is available 24/7 to assist students globally. Offering tools like Essaytyper, Plagiarism Checker, and free paraphrasing, along with academic assistance and proofreading services, we're committed to your success. Connect with us anytime, make secure payments, and overcome academic hurdles with ease."
        ParaImg={images.aboutUs}
      />
      <Service />
      <div style={{ margin:'100px auto auto auto'}}>
      <Stats />
      </div>
      <Subjects />
      <Testimonal />
    </>
  );
};

export default About;
