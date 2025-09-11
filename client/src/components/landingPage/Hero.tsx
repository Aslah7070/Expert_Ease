import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {IMAGES} from '../../assets/images/images';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks/hook';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const imageRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
const isAuthenticated=useAppSelector((state)=>state.auth.isAuthenticated)
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      [titleRef.current, subtitleRef.current],
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      }
    );

    const img = new Image();
    img.src = IMAGES.heroImg1;
    img.onload = () => {
      setImageLoaded(true);
      gsap.fromTo(
        imageRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        }
      );
    };

    return () => {
      img.onload = null;
    };
  }, []);

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-gradient-to-tr from-primary/10 to-primary/30">
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
    <svg
      className="relative block w-full h-[110px] rotate-180"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <path
        d="M0,0V46.29c47.36,22.38,102.1,29.29,158.39,17.71,70.74-14.69,136.56-48.77,207.3-62.87,73.44-14.63,147.66,1.58,218.9,21.82,70.74,20.09,136.5,49.64,207.24,61.45,73.33,12.21,146.64,1.41,218.9-14.89,70.76-16.03,140.12-37.93,210.86-38.84,72.9-.93,144.83,19.29,218.9,35.71V0Z"
        fill="#77a0ed"
      />
    </svg>
  </div>
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12 pb-20">
            <div className=" pt-10 lg:pt-20 flex flex-col justify-center">
              <h1
                ref={titleRef}
                className="text-2xl sm:text-5xl lg:text-5xl font-bold text-foreground lg:leading-tight mb-6"
              >
            Unlock new possibilities by sharing ideas and building together in real time
              </h1>

              <p
                ref={subtitleRef}
                className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl"
              >
                Every conversation is a stepping stone to your next big win
              </p>
              <div>
                {
                  !isAuthenticated?(
                    <Link
                  to="/login"
                  className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground px-8 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
                >
                Join as an Expert
                </Link>
                  ):(
                    <Link
                  to="/user/expert/register"
                  className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground px-8 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
                >
                Join as an Expert
                </Link>
                  )
                }
              </div>
            </div>

            <div
              ref={imageRef}
              className="relative lg:h-96 mt-8 lg:mt-10 pt-10 md:h-96 sm:h-96"
            >
              <div className="relative w-full h-full group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-white/10 rounded-md z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-md z-10" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-primary/5 to-transparent rounded-md z-10 transition-opacity duration-300" />
                
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-blue-200 animate-pulse rounded-xl" />
                )}
                
                <img
                  src={IMAGES.heroImg1}
                  alt="Dashboard Analytics"
                  loading="lazy"
                  className={`object-cover w-full h-full rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xl text-card-foreground font-medium">
              Your people, projects and tasks, all on the world's most beloved
              work operating system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;