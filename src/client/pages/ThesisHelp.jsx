import { Helmet } from 'react-helmet-async'
import images from '../../image'
import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'


const ThesisHelp = () => {
  return (
    <>
    <Helmet>
        <title>Online Thesis Help Australia | Expert Thesis Writing Services</title>
        <link rel="canonical" href="https://edurescueau.com/thesis-help" />
        <meta 
          name="description" 
          content="Get expert online thesis help in Australia from PhD-qualified academic writers. High-quality, plagiarism-free thesis writing services tailored to your research needs." 
        />
      </Helmet>

        <ServiceBanner 
        Title="Online Thesis Assistance"
        Description="Discover authentic and comprehensive thesis solutions effortlessly! Our thesis writing services are accessible 24/7 to support you. Achieve academic excellence and elevate your academic journey with our effective thesis writing assistance."
        BannerImg={images.ThesisBg}
        ULI="Complete confidentiality<br>Money-back guarantee<br>Timely delivery<br>High-quality assignments earning A+<br>Assistance in over 50 subjects<br>Access to a team of 3000+ assignment experts"
        />
        <Para
        subTitle="Our About Us"
        Title="Expert Thesis Assistance Available 24/7"
        Desp="EDU Rescue Australia has established itself as a trusted leader in thesis writing, renowned for its exceptional quality of assistance. We maintain unwavering standards, ensuring that all our thesis writers are highly trained and proficient. Through rigorous testing, we assess their ability to address diverse student needs. Recognizing the diverse requirements across subjects and topics, we recruit writers with expertise in various fields. Leveraging their knowledge and experience, they provide practical insights into assigned thesis projects. Setting us apart from other thesis writing services, EDU Rescue Australia offers affordability without compromising reliability. Our assigned writers, all experts in their fields, adhere to university guidelines and formats, ensuring a seamless submission process."
        ParaImg={images.aboutPara}
        />
        <hr style={{opacity: 0.25}}/>
        <ServiceSteps />
        <ServiceProjects />
        <div style={{ margin:'100px auto auto auto'}}>
      <Stats />
      </div>
      <ServicePara />
      <Cta />
      <Testimonal />
     </>
  )
}

export default ThesisHelp
