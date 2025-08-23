
import AboutHero from '../components/aboutPage/AboutHero'
import Fillers from '../components/aboutPage/Fillers'
import Mission from '../components/aboutPage/Mission'
import TestimonialsSection from '../components/aboutPage/Testimonials'


const About = () => {
  return (
    <div  className=' p-2 md:p-20 space-y-5' >
      <AboutHero/>
      <Mission/>
      <Fillers/>
      <TestimonialsSection/>
    </div>
  )
}

export default About

