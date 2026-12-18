import Image from "next/image";
import CountUp from "./CountUp";
import david from "../public/david.jpeg";

const services = [
  ["Mobile apps", "React Native and Expo, shipped to the App Store and Google Play."],
  ["Web applications", "React, Next.js and Three.js interfaces with clean, typed code."],
  ["Backend and APIs", "Node.js, REST, WebSockets and role-based access control."],
  ["Testing and delivery", "Jest, Playwright, Docker and CI/CD pipelines."],
];

export default function Hero() {
  return (
    <>
      <div className="stage">
        <div className="copy">
          <span className="status"><i />Open to remote work, contracts and relocation</span>
          <p className="hi">Hey. I’m David Osinnowo,</p>
          <h1>
            <span className="ln"><span>A SOFTWARE</span></span>
            {/* <em className="ln"><span>&amp; AI</span></em> */}
            <span className="ln"><span>ENGINEER</span></span>
          </h1>
          <p className="lede">I build web apps, mobile apps and backend services that ship to real users, from Lagos to the App Store.</p>
          <div className="actions">
            <a className="pill" href="#contact">CONTACT ME <span className="ar" aria-hidden="true">→</span></a>
            <a className="ghost" href="#projects">See my work</a>
          </div>
        </div>
        <figure className="arch">
          <Image src={david} loading="eager" alt="Portrait of Osinnowo David Adewale" width={490} height={800} priority />
        </figure>
        <div className="facts">
          <div><b><CountUp to={3} suffix="+" /></b><span>Years experience</span></div>
          <div><b><CountUp to={5} /></b><span>Teams joined</span></div>
          <div><b><CountUp to={3} /></b><span>Apps on the App Store</span></div>
          <div><b>UTC+1</b><span>Lagos, Nigeria</span></div>
        </div>
      </div>
      <div className="strip">
        {services.map(([title, text]) => (
          <div key={title}><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </>
  );
}
