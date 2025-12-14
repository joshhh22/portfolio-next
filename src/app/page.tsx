import Navbar from '../components/layout/Navbar'
import Hero from '../sections/Hero'
import MyStory from '../sections/MyStory'
import Expertise from '../sections/Expertise'
import Projects from '../sections/Projects'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <MyStory />
      <Expertise />
      <Projects />
      <Contact />
    </>
  )
}
