
import {useState,useEffect,UseRef} from 'react'
import images from '../../image'
import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'
import { Helmet } from 'react-helmet-async'

const ClassHelp = () => {
  return (
      <>
         <Helmet>
            <title>Online Class Help Australia | Expert Academic Support</title>
            <link rel="canonical" href="https://edurescueau.com/online-class-help" />
            <meta 
                name="description" 
                content="Get reliable online class help in Australia from experienced academic professionals. Affordable, confidential, and timely support for your online courses." 
            />
            </Helmet>

            <ServiceBanner 
                Title="Expert Online Class Help in Australia"
                Description="Struggling to keep up with your online classes? Get expert assistance for university and college students across Australia. Our team of 3000+ subject-matter experts ensures timely support, helping you stay on track with 50+ subjects. Your privacy is guaranteed with 100% confidentiality and a money-back guarantee. Expect A+ quality every time."
                BannerImg={images.assignmentBg}
                ULI="Complete confidentiality<br>Money-back guarantee<br>Timely support for online classes<br>High-quality academic assistance<br>Help in over 50 subjects<br>Guidance from 3000+ Australian experts"
            />
            <Para
                subTitle="Our About Us"
                Title="Reliable Online Class Help in Australia"
                Desp="Finding dependable online class help in Australia can be tough, but it's essential for staying on top of your academic commitments. At EDU Rescue, our Australian-based academic professionals provide affordable, high-quality support for students enrolled in virtual university and college courses. Whether you're managing multiple subjects or struggling with deadlines, our PhD-certified experts are ready to assist you across all major Australian cities. Trust us to keep your grades up and your stress down — online learning has never been easier."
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

export default ClassHelp