import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import React, { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const Hero = () => {
  const videoRef = useRef();
  const isMobile = useMediaQuery({ query: "(max-width: 778px)" });
  useGSAP(() => {
    const titleSplit = new SplitText(".title", { type: "chars, words" });
    const subtitleSplit = new SplitText(".subtitle", { type: "lines" });

    titleSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(titleSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      stagger: 0.06,
      ease: "expo.out",
    });
    gsap.from(subtitleSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      stagger: 0.06,
      ease: "expo.out",
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          stop: "bottom top",
          scrub: true,
        },
      })
      .to(".left-leaf", { y: -200 }, 0)
      .to(".right-leaf", { y: 200 }, 0);

    const startTrigger = isMobile ? "top 50%" : "center 60%";
    const stopTrigger = isMobile ? "120% top" : "bottom top";

    const videoTl = gsap.timeline({
      scrollTrigger: {
        start: startTrigger,
        stop: stopTrigger,
        trigger: ".cocktail",
        scrub: true,
        pin: true,
      },
    });

    videoRef.current.onloadedmetadata = () => {
      videoTl.to(videoRef.current, {
        currentTime: videoRef.current.duration,
      });
    };
  }, []);

  return (
    <>
      <section className=" noisy " id="hero">
        <h1 className="title">Mojito</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="hero-left-leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="hero-right-leaf"
          className=" right-leaf "
        />
        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block ">
              <p> Cool.Crisp.Classic </p>
              <p className="subtitle">
                Sip the spirit <br /> of Summer
              </p>
            </div>
            <div className="view-cocktails">
              <p className="subtitle">
                {" "}
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes - designed to delight your
                senses.{" "}
              </p>
              <a href="#cocktails"> View cocktails </a>
            </div>
          </div>
        </div>
      </section>
      <div className=" video absolute inset-0 ">
        <video
          ref={videoRef}
          src="/videos/output.mp4"
          muted
          playsInline
          preload="auto"
          className="cocktail"
        />
      </div>
    </>
  );
};

export default Hero;
