import { HERO_CONTENT, PROFILE } from "../constants";
import profilePic from "../assets/manav_picture.jpg";
import Waveform from "./Waveform";

const Hero = () => (
  <section id="top" className="hero">
    <div className="wrap hero__grid">
      <div className="hero__text">
        <h1 className="hero__name">
          <span>Manav</span> <span>Jain</span>
        </h1>
        <p className="hero__role">{PROFILE.title}</p>
        <p className="hero__lede">{HERO_CONTENT}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#contact">Get in touch</a>
          <a className="btn" href="#projects">View projects</a>
        </div>
      </div>
      <figure className="hero__photo">
        <img src={profilePic} alt="Portrait of Manav Jain" width="808" height="869" />
      </figure>
    </div>
    <div className="hero__wave">
      <Waveform />
    </div>
  </section>
);

export default Hero;
