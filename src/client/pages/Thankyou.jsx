import { Helmet } from "react-helmet-async";
import SmallBanner from "../components/SmallBanner";
import images from "../../image";
import { Link } from "react-router-dom";

const Thankyou = () => {
  return (
    <>
      <Helmet>
      <title>Thank You | EDU Rescue Australia</title>
      <link rel="canonical" href="https://edurescueau.com/thank-you" />
      <meta 
        name="description" 
        content="Thank you for contacting EDU Rescue Australia. We’ve received your request and will get back to you shortly with expert academic assistance." 
      />
    </Helmet>

      <div className="content">
        <div className="wrapper-1">
          <div className="wrapper-2">
            <h1 style={{ marginBottom:'60px', marginTop:'2rem'}}>Thank you !</h1>
            <p>One of our consultant will contact you soon!</p>
           <Link to={'/'} style={{ cursor:'pointer'}}> <button className="go-home">go home</button></Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Thankyou;
