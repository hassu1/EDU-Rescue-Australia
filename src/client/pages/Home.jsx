import { Banner, Client, Cta, Para, Process, Sample, Service, Stats, Subjects, Testimonal } from "../../index";
import images from "../../image";
import { Helmet } from "react-helmet-async";
import ServicesTwo from "../components/ServicesTwo";

const Home = () => {
  return (
    <>
        <Helmet>
        <title>EDU Rescue Australia | Affordable Academic Help</title>
        <link rel="canonical" href="https://edurescueau.com/" />
        <meta 
          name="description" 
          content="EDU Rescue Australia offers affordable and reliable academic help, including assignment writing, online class assistance, and exam support across Australia." 
        />
      </Helmet>
      <Banner
        Title="Online Class & Exam Assistance You Can Rely On"
        Description="Looking for trusted Online Class Help and Online Exam Help in Australia? EDU Rescue Australia connects you with academic experts to manage your classes, ace your exams, and boost your grades all at student-friendly prices."
        BannerImg={images.HomeBanner}
      />
      <Client />
      <Para
      subTitle="Our About Us"
      Title="Our Mission And Vision"
      Desp="  At EDU Rescue Australia, our mission is to empower students across Australia by offering reliable and result-driven academic support. We specialise in Online Class Help and Online Exam Help, ensuring students can keep up with demanding course schedules and secure top grades. Our vision is to become Australia's most trusted academic partner by delivering consistent, high-quality services backed by subject matter experts holding Master’s and PhDs. We are committed to academic integrity, timely delivery, and personalised assistance for every student in need."
      ParaImg={images.HomePara}
      />
      <ServicesTwo />
      <Service />
      <Cta />
      <Sample />
      <Process />
      <Stats />
      <Subjects />
      <Testimonal />
    </>
  );
};

export default Home;
