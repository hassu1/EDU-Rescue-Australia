import { Helmet } from 'react-helmet-async'
import images from '../../image'
import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'


const EssayHelp = () => {
  return (
    <>
      <Helmet>
        <title>Online Essay Help Australia | Professional Essay Writing Services</title>
        <link rel="canonical" href="https://edurescueau.com/online-essay-help" />
        <meta 
          name="description" 
          content="Get expert online essay help in Australia from professional academic writers. 100% original, plagiarism-free, and tailored essays delivered on time." 
        />
      </Helmet>
        <ServiceBanner 
        Title="Professional Essay Writing Assistance"
        Description="Unlock academic success with our expert essay writing services. Enjoy top-quality, plagiarism-free assignments at unbeatable prices. Trust our vetted writers for punctual delivery and elevate your academic journey today. Claim your 20% discount now!"
        BannerImg={images.EssayBannerBG}
        ULI="Complete confidentiality<br>Money-back guarantee<br>Timely delivery<br>High-quality assignments earning A+<br>Assistance in over 50 subjects<br>Access to a team of 3000+ assignment experts"
        />
        <Para
        subTitle="Our About Us"
        Title="Affordable Essay Writing Services: A Student's Essential"
        Desp="For students navigating through the challenges of academia, accessing affordable essay writing services online, like those offered by EDU Rescue Australia, becomes a crucial lifeline. Assignments are an integral part of academic life, yet many find themselves overwhelmed by the pressure of deadlines and the complexities of writing. In such situations, professional assistance becomes indispensable. EDU Rescue Australia AU emerges as a dependable ally for students in need. Our streamlined workflow not only ensures timely submission but also fosters valuable learning experiences for students. Contrary to common misconceptions, opting for affordable essay writing services doesn't compromise on quality. In fact, it opens doors to numerous benefits, paving the way for a brighter academic future and better opportunities ahead."
        ParaImg={images.EssayParaIMG}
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

export default EssayHelp
