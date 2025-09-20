

interface Testimonial {
    quote: string;
    name: string;
    username: string;
    image: string;
  }
  
  import { Card } from "../ui/Card";
  import {IMAGES} from "../../assets/images/images"
  import FeedbackForm from "../aboutPage/Feedback";
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
  } from "../ui/Carousel";
  import Autoplay from "embla-carousel-autoplay";
import { AnimatedModalDemo } from "../re_usables/animatedModal";
  
  const testimonials: Testimonial[] = [
    {
      quote: "Nexus transformed my learning and networking. The mentors and premium content are game-changers!",
      name: "John Doe",
      username: "@johndoe",
      image: "react_img"
    },
    {
      quote: "The premium features on Nexus are worth it. I've gained so much knowledge and made great connections.",
      name: "Neha K",
      username: "@neha",
      image: "react_img"
    },
    {
      quote: "Nexus made professional networking easy and meaningful. The mentor sessions were invaluable!",
      name: "Ankit T",
      username: "@ankit",
      image: "react_img"
    },
    {
      quote: "Nexus has been a game-changer for my career. The mentors offer practical advice, and the premium content is top-notch.",
      name: "Vikram M",
      username: "@vikram",
      image: "react_img"
    },
    {
      quote: "Joining Nexus was the best decision for my professional growth. The community is incredible!",
      name: "Rajan S",
      username: "@rajan",
      image: "react_img"
    },
    {
      quote: "Nexus made networking so easy. I've made valuable connections and grown both professionally and personally.",
      name: "Sakshi J",
      username: "@sakshi",
      image: "react_img"
    },
       {
      quote: "Joining Nexus was the best decision for my professional growth. The community is incredible!",
      name: "Rajan S",
      username: "@rajan",
      image: "react_img"
    },
    {
      quote: "Nexus made networking so easy. I've made valuable connections and grown both professionally and personally.",
      name: "Sakshi J",
      username: "@sakshi",
      image: "react_img"
    },
     {
      quote: "Nexus made networking so easy. I've made valuable connections and grown both professionally and personally.",
      name: "Sakshi J",
      username: "@sakshi",
      image: "react_img"
    },
        {
      quote: "Joining Nexus was the best decision for my professional growth. The community is incredible!",
      name: "Rajan S",
      username: "@rajan",
      image: "react_img"
    },
  ];
  
  const TestimonialsSection: React.FC = () => {
    const topRowTestimonials = testimonials.filter((_, i) => i % 2 === 0);
    const bottomRowTestimonials = testimonials.filter((_, i) => i % 2 === 1);
    const extendedTopRow: Testimonial[] = [...topRowTestimonials, ...topRowTestimonials, ...topRowTestimonials];
    const extendedBottomRow: Testimonial[] = [...bottomRowTestimonials, ...bottomRowTestimonials, ...bottomRowTestimonials];
  

    const pluginTop = Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    });
  
    const pluginBottom = Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    });
  
    return (
      <section className="py-20 relative overflow-hidden ">
     <h2 className="text-3xl font-bold text-center mb-5">What Our Clients Say</h2>
<p className="text-center text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
  Hear from our valued clients who have experienced the impact of our services firsthand. 
  Their feedback inspires us to keep delivering excellence every day. 
</p>
<AnimatedModalDemo title=" Book Slots" btn1="Cancel" btn2="Book Now"  >
  <FeedbackForm/>
</AnimatedModalDemo>
        <div className="max-w-[80rem] mx-auto px-4">
          <div className="space-y-6">
      
            <Carousel 
              className="w-full overflow-visible"
              plugins={[pluginTop]}
              opts={{
                align: "start",
                loop: true,
                skipSnaps: false,
                containScroll: "trimSnaps"
              }}
            >
              <CarouselContent className="-ml-4">
                {extendedTopRow.map((testimonial: Testimonial, index: number) => (
                  <CarouselItem 
                    key={`top-${index}`} 
                    className="pl-4 basis-full flex justify-center md:basis-1/2 lg:basis-1/4  h-60"
                  >
                    <Card className="bg-gradient-to-tr from-[#034758] via-[#2d6979] to-[#4c80bb] w-72  p-6 rounded-xl text-black h-11/12 transform transition-all duration-300 hover:scale-105">
                      <p className="mb-4 text-sm">{testimonial.quote}</p>
                      <div className="flex items-center gap-4">
                        <img
                          src={IMAGES.child||""}
                          alt={testimonial.name}
                          width={200}
                          height={200}
                          className="rounded-full w-10 h-10"
                        />
                        <div>
                          <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-gray-400">{testimonial.username}</p>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <Carousel 
              className="w-full overflow-visible "
              plugins={[pluginBottom]}
              opts={{
                align: "start",
                loop: true,
                skipSnaps: false,
                containScroll: "trimSnaps"
              }}
            >
              <CarouselContent className="-ml-4">
                {extendedBottomRow.map((testimonial: Testimonial, index: number) => (
                  <CarouselItem 
                    key={`bottom-${index}`} 
                    
                    className="pl-4 flex justify-center basis-full md:basis-1/2 lg:basis-1/4 h-60"
                  >
                    <Card className="bg-gradient-to-tr from-[#2189a3] via-[#265a68] to-[#6cca0e] w-72 p-6 rounded-xl text-black h-11/12 transform transition-all duration-300 hover:scale-105">
                      <p className="mb-4 text-sm">{testimonial.quote}</p>
                      <div className="flex items-center gap-4">
                        <img
                            src={IMAGES.child||""}
                          alt={testimonial.name}
                          width={200}
                          height={200}
                          className="rounded-full w-10 h-10"
                        />
                        <div>
                          <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-gray-400">{testimonial.username}</p>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>
    );
  };


export default TestimonialsSection;