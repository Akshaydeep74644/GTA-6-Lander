import bgimg from "./assets/bg.png";
import skyimg from "./assets/sky.png";
import mainbgimg from "./assets/bgbg.png";
import girmimg from "./assets/girlbg.png";
import consoleimg from "./assets/ps5.png";
import "remixicon/fonts/remixicon.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState } from "react";

function App() {
  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-text-mark", {
      duration: 1,
      delay: 1,
      rotate: 10,
      transformOrigin: "50%, 50%",
      ease: "power3.easeInOut",
    }).to(".vi-text-mark", {
      scale: 20,
      delay: -1.8,
      transformOrigin: "50%, 50%",
      duration: 4,
      ease: "power4.inOut",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      ease: "Expo.easeInOut"
    })

    gsap.to(".skyimg", {
      scale: 1.1,
      rotate: 0,
      delay: -0.8,
      duration: 2,
      ease: "Expo.easeInOut"
    })

    gsap.to(".bgimg", {
      scale: 1.1,
      rotate: 0,
      delay: -0.7,
      duration: 2,
      ease: "Expo.easeInOut"
    })


    gsap.to(".girlimg", {
      scale: 0.9,
      x: "-50%",
      delay: -0.9,
      duration: 2,
      ease: "Expo.easeInOut"
    })


    const mainbox = document.querySelector(".main");

    mainbox?.addEventListener("mousemove", (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".hometext span", {
        x: `${xMove * 0.4}%`,
        delay: 0.1,
      });

      gsap.to(".skyimg", {
        x: xMove,
        delay: 0.1,
      });

      gsap.to(".bgimg", {
        x: xMove,
        delay: 0.1,
      });

    });
    gsap.to(".bgimg", {
      scale: 1.1,
      rotate: 0,
      delay: -0.7,
      duration: 2,
      ease: "Expo.easeInOut"
    })

  }, [showContent]);

  return (
    <>
      {!showContent ? (
        <div className="svg bg-zinc-950 w-full h-screen z-[100] fixed top-0 left-0">
          <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
            <defs>
              <mask id="textMask">
                <rect width="100%" height="100%" fill="black" />
                <g className="vi-text-mark">
                  <text
                    x="50%"
                    y="25%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="200"
                    fontWeight="bold"
                    fontFamily="pricedown"
                    fill="white"
                  >
                    VI
                  </text>
                </g>
              </mask>
            </defs>

            <image
              href={bgimg}
              width="100%"
              height="100%"
              className="bg-cover bg-top"
              preserveAspectRatio="xMidYMid slice"
              mask="url(#textMask)"
            />
          </svg>
        </div>
      ) : (
        <div className="main scale-[1.6] -rotate-10 h-screen w-full relative overflow-hidden bg-white">
          <div className="navbar w-full absolute top-0 left-0 z-[20] p-4">
            <div className="logo flex gap-2 items-center">
              <div className="lines flex flex-col gap-1">
                <div className="w-12 h-1 bg-amber-50"></div>
                <div className="w-9 h-1 bg-amber-50"></div>
                <div className="w-5 h-1 bg-amber-50"></div>
              </div>
              <h1 className="text-3xl text-white tracking-wider">RockStart</h1>
            </div>
          </div>
          <div className="imgbox relative w-full h-full z-[10]">
            <img
              src={skyimg}
              className="skyimg scale-[1.7] -rotate-5 absolute top-0 left-0 w-full h-full object-cover"
            />
            <img
              src={mainbgimg}
              className="bgimg scale-[1.9] rotate-10 absolute top-0 left-0 w-full h-full object-cover"
            />
            <div className="hometext absolute top-10 left-1/2 text-center -translate-x-1/2 leading-none z-[10] flex flex-col text-[15rem] text-white pointer-events-none">
              <span>Grand</span>
              <span>Theif</span>
              <span>Auto</span>
            </div>
            <img
              src={girmimg}
              className="girlimg absolute -bottom-[40%] left-1/2 z-[15] -translate-x-1/2 scale-[2]"
            />
          </div>
          <div className="bottom flex flex-row justify-between z-[20] w-full absolute bottom-0 left-0 p-4">
            <div>
              <img src={consoleimg} className="w-60" />
            </div>
            <div className="flex gap-3 text-white items-center">
              <i className="ri-arrow-down-line text-3xl "></i>
              <span className="tracking-widest">scroll down</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
