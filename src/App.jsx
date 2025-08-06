import React from 'react';
import Header from './Components/Header/Header';
import Hero from './Components/Hero/hero';
import Section from './Components/Section/Section';
import Subtitle from './Components/Subtitle/Subtitle';
import Content from './Components/Content/Content';
import Widget from './Components/Widget/Widget';
import Question from './Components/Question/Question';
import Footer from './Components/Footer/Footer';
import "./App.css"
const App = () => {
  return (
    <div>
          <Header/>
          <Hero/>
          <Section/>
          <Subtitle/>
          <Content/>
          <Widget/>
          <Question/>
          <Footer/>
    </div>
  )
}

export default App