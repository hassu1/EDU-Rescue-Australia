
  import {useState,useEffect,UseRef} from 'react'
    import images from '../../image'
    import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'
    import { Helmet } from 'react-helmet-async'

const ExamHelp = () => {
  return (
    
  
      <>
             <Helmet>
                <title>Online Exam Help</title>
                <link rel="canonical" href="https://edurescueau.com/online-exam-help" />
                <meta name="description" content="Get reliable and confidential online exam help in Australia from PhD-certified experts. Guaranteed grades, timely support, and full confidentiality for all online exams." />
            </Helmet>
               <ServiceBanner 
                    Title="Trusted Online Exam Help in Australia"
                    Description="Worried about your upcoming online exams? EDU Rescue Australia offers expert assistance for students across the country. Our team of 3000+ qualified professionals ensures accurate, timely, and confidential support in 50+ subjects. Score higher and reduce exam stress with our proven online exam help services."
                    BannerImg={images.ThesisBg}
                    ULI="Complete confidentiality<br>Money-back guarantee<br>On-time support for all exams<br>100% accuracy and expert solutions<br>Assistance in over 50 subjects<br>Help from 3000+ exam experts"
                />
               <Para
                    subTitle="About Our Service"
                    Title="Expert Online Exam Help in Australia"
                    Desp="Online exams can be overwhelming, especially when you're balancing multiple courses or personal responsibilities. At EDU Rescue Australia, we specialize in helping university and college students succeed in their online exams. Our PhD-qualified experts are well-versed in all major Australian curriculums and offer real-time, accurate support. Whether it's a timed test or open-book format, we provide stress-free, confidential, and affordable exam assistance to ensure your academic success. Join thousands of students who’ve already secured better results with our help."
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

export default ExamHelp