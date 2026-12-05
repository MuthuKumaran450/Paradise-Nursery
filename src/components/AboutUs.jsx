import React from "react";
import { Leaf, Heart, Sun } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span className="eyebrow">OUR STORY</span>
        <h2>A little more green, a lot more joy.</h2>
        <p>
          Paradise Nursery makes it easy to bring the calm and beauty of nature
          into your everyday spaces. We carefully select indoor plants for
          homes, workspaces, and every growing plant parent.
        </p>
      </div>
      <div className="about-values">
        <article className="value-card">
          <Leaf size={27} />
          <h3>Thoughtfully selected</h3>
          <p>Plants chosen for their beauty, character, and suitability for indoor living.</p>
        </article>
        <article className="value-card">
          <Heart size={27} />
          <h3>Here to help you grow</h3>
          <p>Friendly guidance to help you choose and care for your new green companions.</p>
        </article>
        <article className="value-card">
          <Sun size={27} />
          <h3>Happier spaces</h3>
          <p>Simple ways to make your home feel more welcoming, vibrant, and alive.</p>
        </article>
      </div>
    </section>
  );
}