import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Agentic } from './components/sections/Agentic'
import { Closing } from './components/sections/Closing'
import { Customize } from './components/sections/Customize'
import { Hero } from './components/sections/Hero'
import { Proof } from './components/sections/Proof'
import { Workflow } from './components/sections/Workflow'
import './App.css'

function App() {
  return (
    <div className="site">
      <Header />
      <main id="top">
        <Hero />
        <Proof />
        <Agentic />
        <Workflow />
        <Customize />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}

export default App
