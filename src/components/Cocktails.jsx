import React from "react";
import { cocktailLists, mockTailLists } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Cocktails = () => {
  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#cocktails",
          start: "top 30%",
          stop: "bottom 80%",
          scrub: true,
        },
      })
      .from("#c-left-leaf", { x: -100, y: 100 })
      .from("#c-right-leaf", { x: 100, y: 100 });
  });
  return (
    <section className=" noisy " id="cocktails">
      <img
        src="/images/cocktail-left-leaf.png"
        id="c-left-leaf"
        alt="c-left-leaf"
      />
      <img
        src="/images/cocktail-right-leaf.png"
        id="c-right-leaf"
        alt="c-right-leaf"
      />
      <div className="list">
        <div className="popular">
          <h2> Most popular cocktails:</h2>
          {cocktailLists.map(({ name, country, detail, price }) => (
            <ul>
              <li>
                <div className="flex-col">
                  <h3> {name} </h3>
                  <p>
                    {" "}
                    {country} | {detail}{" "}
                  </p>
                </div>
                <span> - {price}</span>
              </li>
            </ul>
          ))}
        </div>
        <div className="loved">
          <h2>Most loved mocktails:</h2>
          {mockTailLists.map(({ name, country, detail, price }) => (
            <ul>
              <li>
                <div className="flex-col">
                  <h3> {name} </h3>
                  <p>
                    {" "}
                    {country} | {detail}{" "}
                  </p>
                </div>
                <span> - {price}</span>
              </li>
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cocktails;
