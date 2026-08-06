import Herosection from "@/components/landing-page/hero-section";
import FeatureCards from "@/components/landing-page/feature-cards"
import {Button} from "@/components/ui/button"
import Image from "next/image";

export default function Home() {
  return (
  
  <>

    {/* <Button variant="outline" size='default' className=" w-fit cursor-pointer">Click Me</Button> */}
  
    <Herosection />
    <FeatureCards />
  </>


  );
}
