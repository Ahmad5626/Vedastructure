import Image from "next/image"
import Header from "./(root)/header/page";
import FeaturesSection from "@/components/FeaturesSection";
import Product from "@/components/Product";
import HeroSection from "@/components/HeroSection";
import Testimonials from "@/components/Testimonials";
import ChooseYourWeed from "@/components/Weed";
import FooterSection from "./(root)/footer/page";

export default function Home() {
  return (
 <>
  <>
    <Header/>
    <HeroSection/>
    <FeaturesSection/>
    <Product/>
    <Testimonials/>
    <ChooseYourWeed/>
    <FooterSection/>
    
  </>
 </>
  );
}
