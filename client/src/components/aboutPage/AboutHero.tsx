import  { useEffect, useRef } from 'react';
import { IMAGES } from "../../assets/images/images";
import { gsap } from "gsap";
const AboutHero = () => {
     const pageRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Page fade-in
    timeline.fromTo(
      pageRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.8 }
    );

    // Staggered children animations
    const elements = document.querySelectorAll(".animate-in");
    gsap.fromTo(
      elements,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        delay: 1
      }
    );
  }, []);
  return (
    <section
    ref={pageRef}
    className="min-h-screen w-full  flex items-center justify-center bg-gradient-to-b from-background to-muted px-6 lg:px-20 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center  max-w-6xl w-full">
        <div className="animate-in space-y-6">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
            Our Journey to <span className="text-primary">ExpertEase</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded in 2025, ExpertEase began with a bold mission: to make expert advice accessible to anyone, anywhere, in real-time.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our founders saw how difficult it was to connect with the right industry professionals for quick, meaningful guidance. They envisioned a modern platform where secure video calls, instant messaging, and seamless scheduling could bring experts and users together effortlessly.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Today, ExpertEase empowers individuals and businesses worldwide to connect with verified experts across multiple industries — helping people make informed decisions, solve problems faster, and work smarter.
          </p>
        </div>
        <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border animate-in transform transition duration-500 hover:scale-105">
          <img
            src={IMAGES.AboutHero}
            alt="ExpertEase Team"
            className="w-full h-[450px] object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default AboutHero;
