import BannerSlider from "@/components/ecommerce/HomePage/BannerSlider";
import BestSeller from "@/components/ecommerce/HomePage/BestSeller";
import Blog from "@/components/ecommerce/HomePage/Blog";
import Brand from "@/components/ecommerce/HomePage/Brand";
import SpecialOffer from "@/components/ecommerce/HomePage/SpecialOffer";
import EcomLayout from "@/layouts/ecom-layout";

export default function Home() {
    return(
        <EcomLayout>
            <BannerSlider />
            <BestSeller />
            <SpecialOffer />
            <Brand />    
            <Blog />    
        </EcomLayout>
    );
}

Home.layout = null;