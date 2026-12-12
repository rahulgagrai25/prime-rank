import Image from "next/image";
import './globals.css' // Your global CSS file
import Hero from "./components/hero"
import Expertise from "./components/Expertise";
import Portfolio from "./components/Portfolio";
import Carousel from "./components/Carousel";
import Technology from "./components/Technology";
import About from "./components/About";
import Review from "./components/Review";
import Blog from "./components/Blog";
import Certification from "./components/Certification";
import FAQ from "./components/FAQ";


export default function Home() {
  return (
    <>
    <Hero></Hero>
    <Expertise></Expertise>
    <Portfolio></Portfolio>
    <Carousel></Carousel>
    <Technology></Technology>
    <About></About>
    <Review></Review>
    <Blog></Blog>
    <Certification></Certification>
    <FAQ></FAQ>
    </>
  );
}
