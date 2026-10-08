import SectionHeader from "@/components/common/section-header";
import ProductSubmitForm from "@/components/products/product-submit-form";
import { RocketIcon, SparklesIcon } from "lucide-react";

export default function SubmitPage(){
    return(
        <section className="py-14">
             <div className='wrapper'>
            <SectionHeader icon={SparklesIcon} title="Submit your product" description="Share your creation with the community, Your submission will be revieved before going live."/>
            <div className='max-w-2xl mx-auto px-2'>
            <ProductSubmitForm />
            </div>
        </div>
        </section>
    )
}