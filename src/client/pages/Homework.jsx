import { Helmet } from 'react-helmet-async'
import images from '../../image'
import {Cta, Para, ServiceBanner, ServicePara, ServiceProjects, ServiceSteps, Stats, Testimonal} from '../../index'


const Homework = () => {
  return (
    <>
          <Helmet>
          <title>Homework Help Australia | Expert Homework Assistance</title>
          <link rel="canonical" href="https://edurescueau.com/homework-help" />
          <meta 
            name="description" 
            content="Get expert homework help in Australia from qualified academic professionals. Affordable, plagiarism-free, and timely homework assistance across all subjects." 
          />
        </Helmet>
        <ServiceBanner 
        Title="Get Reliable Homework Help Now!"
        Description="Discover affordable homework help services that guarantee exceptional academic support. Our dedicated homework helpers boast a remarkable 97% on-time delivery record for homework solutions. With us, you can count on:"
        BannerImg={images.HomeBG}
        ULI="Complete confidentiality<br>Money-back guarantee<br>Timely delivery<br>High-quality assignments earning A+<br>Assistance in over 50 subjects<br>Access to a team of 3000+ assignment experts"
        />
        <Para
        subTitle="Our About Us"
        Title="Australian Assignment Help Online"
        Desp="Securing online assignment help in Australia can be challenging, but crucial for timely completion of subjects. Our team of Australian writers is dedicated to providing affordable academic writing services for university students across the country. With our esteemed academic writers, accessible from any Australian city, we've aided countless students in achieving excellent grades, particularly in challenging subjects. Trust our highly experienced team of PhD-certified professionals with outstanding academic backgrounds in various fields. If you need assignment assistance, rely on us completely - you won't regret it."
        ParaImg={images.HomePara}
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

export default Homework
