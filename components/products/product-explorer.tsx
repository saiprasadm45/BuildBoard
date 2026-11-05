"use client";
import { ClockIcon, X, SearchIcon, TrendingUpIcon, Trophy, UndoDot } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import ProductCard from "./product-card";
import { Producttype } from "@/types";
import { useMemo, useState } from "react";

export default function ProductExplorer({ products }: { products: Producttype[] }) {

    const [sortBy, setSortBy] = useState<"reset" | "recent" | "featured">("reset");

    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = useMemo(() => {
        const filtered = [...products]
        if(searchQuery.length > 0){
            return products.filter((product) =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }


        switch(sortBy){
            case "reset":
                setSearchQuery("");
                return filtered.sort((a,b)=> b.voteCount - a.voteCount);
            case "featured":
                return filtered.filter((product) => product.voteCount > 100);
            case "recent":
                return filtered.sort((a,b)=> new Date(b.createdAt||"").getTime() - new Date(a.createdAt||"").getTime());
            default: 
                return filtered;
        }

    }, [searchQuery, products, sortBy]);

     const handleFeatured = () => {
        setSearchQuery("");
        setSortBy("featured");
    };


    const handleRecent = () => {
        setSearchQuery("");
        setSortBy("recent");
    };

    const handleReset = () => {
        setSearchQuery("");
        setSortBy("reset");
    };

	return (
		<div>
			<div className="flex flex-col sm:flex-row gap-4">
				<div className="flex-1 relative">
                    <SearchIcon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
					<Input placeholder="Search products..." className="w-full pl-9" type="text" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} />
                    <X className="size-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground cursor-pointer" onClick={() => setSearchQuery("")} />
				</div>
				<div className="flex gap-2">
					<Button className="cursor-pointer" onClick={() => handleFeatured()} variant={sortBy === "featured" ? "default" : "outline"}>
						<Trophy className="size-4" /> Featured
					</Button>
					<Button variant={sortBy === "recent" ? "default" : "outline"} className="cursor-pointer" onClick={()=> handleRecent()}>
						<ClockIcon className="size-4" /> Recent
					</Button>
                    <Button className="cursor-pointer" variant={sortBy === "reset" ? "default" : "outline"} onClick={()=> handleReset()}>
						<UndoDot className="size-4" /> Reset
					</Button>
				</div>
			</div>
                
                <div className="mb-6">
                    <p className=" text-sm text-muted-foreground mt-4">Showing {filteredProducts.length} products</p>
                </div>
            
			<div className="grid-wrapper mt-5">
                 {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
            </div>
		</div>
	);
}
