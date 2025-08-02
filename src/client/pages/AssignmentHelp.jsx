import {useState,useEffect,UseRef} from 'react'
import images from '../../image'
import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'
import { Helmet } from 'react-helmet-async'


const AssignmentHelp = () => {
  return (
    <>
      <Helmet>
      <title>Online Assignment Help Australia | Expert Academic Assistance</title>
      <link rel="canonical" href="https://edurescueau.com/online-assignment-help" />
      <meta 
        name="description" 
        content="Get professional online assignment help in Australia from qualified experts. Timely, plagiarism-free, and affordable academic assistance tailored to your needs." 
      />
    </Helmet>
        <ServiceBanner 
        Title="Expert Assignment Writing Services"
        Description="Impeccable assistance for college and university students in the US. Get instant help with assignments covering 50+ subjects, delivered on time by our team of 3000+ experts. Your privacy guaranteed with 100% confidentiality and a money-back guarantee.mExpect A+ quality every time."
        BannerImg={images.assignmentBg}
        ULI="Complete confidentiality<br>Money-back guarantee<br>Timely delivery<br>High-quality assignments earning A+<br>Assistance in over 50 subjects<br>Access to a team of 3000+ assignment experts"
        />
        <Para
        subTitle="Our About Us"
        Title="Australian Assignment Help Online"
        Desp="Securing online assignment help in Australia can be challenging, but crucial for timely completion of subjects. Our team of Australian writers is dedicated to providing affordable academic writing services for university students across the country. With our esteemed academic writers, accessible from any Australian city, we've aided countless students in achieving excellent grades, particularly in challenging subjects. Trust our highly experienced team of PhD-certified professionals with outstanding academic backgrounds in various fields. If you need assignment assistance, rely on us completely - you won't regret it."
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

export default AssignmentHelp
