
import ChatBot from '../components/Chatbout'
import TopExperts from '../components/experts/TopExperts'
import { Faqs } from '../components/landingPage/Faq'
// import Demo from '../components/landingPage/Demo'
import Hero from '../components/landingPage/Hero'

const Home = () => {
  return (
    <div className=''>
     
      <Hero/>
      {/* <Demo/> */}
     <TopExperts/>
     <Faqs/>
      <ChatBot/>
    </div>
  )
}

export default Home
