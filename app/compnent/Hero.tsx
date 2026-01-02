import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";
import { Spotlight } from "@/components/ui/spotlight"
import {Button} from "@/components/ui/moving-border"
import { Boxes } from "@/components/ui/background-boxes";



function Hero() {
    return (
        <>
        
            <div className="h-auto 'md:h-[640px]' w-full  rounded-md  flex-col items-center justify-center 
       relative overflow-hidden mx-auto py-10 md:py-0 ">
                   
   
                <div className="p-4 py-60 relative z-10 w-full text-center ">
    <Boxes/>
           <h1 className="pt-20 md:mt-0 text-4xl 
                    md:text-7xl font-bold bg-clip-text 'text-transparent'
                    'bg-gradient-to-b' text-white from-neutral-50 to-neutral-400">Master the art of Cart </h1>
                    <p className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto">drive into our comprehensive carts and transform your musical journey today. 
                        Whether you're a beginner  or looking to refine your carts skills 
                        .join us and purches now my carts..</p>
                        <div className="mt-4 ">

                            <Link className="text-white" href={"/carts"}>
                            <Button>Explore Carts</Button>
                            </Link>
                        </div>
                </div>
            </div>
        </>
    )
}

export default Hero