
import ChatBot from '../components/Chatbout'
import Demo from '../components/landingPage/Demo'
import Hero from '../components/landingPage/Hero'
import NavBar from '../components/landingPage/NavBar'

const Home = () => {
  return (
    <div className=''>
      <NavBar/>
      <Hero/>
      <Demo/>

      <ChatBot/>
    </div>
  )
}

export default Home
