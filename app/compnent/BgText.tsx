
"use client";
import React from "react";
import { GlowingStarsBackgroundCard, GlowingStarsDescription, GlowingStarsTitle } from "@/components/ui/glowing-stars";
import { MaskContainer } from "@/components/ui/svg-mask-effect";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { BackgroundLines } from "@/components/ui/background-lines";
import { Meteors } from "@/components/ui/meteors";
import { BackgroundGradient } from "@/components/ui/background-gradient";




export function BgText() {



  return (
    <BackgroundLines className="py-12 p-4 text-white bg-gray-900">

      <div>


        <div className="text-center pt-1">
          <p className="text-green-700 font-bold text-xl ">ABOUT CARTS</p>
          <h1 className="text-center font-bold mt-1 'font-[poppise]' text-5xl py-2 text-white">Learn With the card</h1>
        </div>

        <div className="flex  mt-4">
          <div className="grid gap-10 p-16 justify-center gird-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">

            
            <BackgroundGradient className="rounded-[22px] max-w-sm  mt-3 sm:p-10 bg-white dark:bg-zinc-900">
            <img
              src={"https://static.vecteezy.com/system/resources/thumbnails/014/888/186/small/black-honeycomb-hexagon-with-blue-glowing-neon-lighting-background-sci-fi-and-science-technology-concept-3d-illustration-rendering-photo.jpg"}
              alt="jordans"
              height="400"
              width="400"
              className="object-contain"
            />
            <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
              Air Jordan 4 Retro Reimagined
            </p>

            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              The Air Jordan 4 Retro Reimagined Bred will release on Saturday,
              February 17, 2024. Your best opportunity to get these right now is by
              entering raffles and waiting for the official releases.
            </p>
            <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
              <span>Buy now </span>
              <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
                $100
              </span>
            </button>
          </BackgroundGradient>
            <BackgroundGradient className="rounded-[22px] max-w-sm  mt-3 sm:p-10 bg-white dark:bg-zinc-900">
            <img
              src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo4mFZeY-iqgmx5FTSZhyOaUeV4PKBAojh-w&s"}
              alt="jordans"
              height="400"
              width="400"
              className="object-contain"
            />
            <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
              Air Jordan 4 Retro Reimagined
            </p>

            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              The Air Jordan 4 Retro Reimagined Bred will release on Saturday,
              February 17, 2024. Your best opportunity to get these right now is by
              entering raffles and waiting for the official releases.
            </p>
            <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
              <span>Buy now </span>
              <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
                $100
              </span>
            </button>
          </BackgroundGradient>
            <BackgroundGradient className="rounded-[22px] max-w-sm  mt-3 sm:p-10 bg-white dark:bg-zinc-900">
            <img
              src={"https://images.unsplash.com/photo-1670367248899-a7d385c732b5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
              alt="jordans"
              height="400"
              width="400"
              className="object-contain"
            />
            <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
              Air Jordan 4 Retro Reimagined
            </p>

            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              The Air Jordan 4 Retro Reimagined Bred will release on Saturday,
              February 17, 2024. Your best opportunity to get these right now is by
              entering raffles and waiting for the official releases.
            </p>
            <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
              <span>Buy now </span>
              <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
                $100
              </span>
            </button>
          </BackgroundGradient>
          
          </div>

          {/* 
            <div className="flex  items-center justify-center antialiased">
              <GlowingStarsBackgroundCard>
                <GlowingStarsTitle>cart style bro </GlowingStarsTitle>
                <div className="flex justify-between items-end">
                  <GlowingStarsDescription>
                    The power of full-stack to the frontend. Read the release notes.
                  </GlowingStarsDescription>
                  <div className="h-8 w-8 rounded-full bg-[hsla(0,0%,100%,.1)] flex items-center justify-center">
                    <Icon />
                  </div>
                </div>
              </GlowingStarsBackgroundCard>
            </div>

             <div className="relative flex size-60 items-end justify-end overflow-hidden rounded-md rounded-tl-3xl rounded-br-3xl rounded-bl-3xl border border-transparent px-4 shadow ring-1 shadow-black/10 ring-black/5 md:size-100 dark:shadow-white/10 dark:ring-white/5">
      <img
        src="https://img.freepik.com/premium-psd/floral-abstract-3d-illustration_785462-473.jpg?semt=ais_hybrid&w=740&q=80"
        className="absolute inset-0 z-20 m-auto size-10 md:size-20 dark:invert dark:filter"
      />
      <div className="relative z-20 flex w-full justify-between px-2 py-3 backdrop-blur-[2px] md:px-4">
        <p className="text-xs font-normal text-neutral-600 md:text-sm dark:text-neutral-400">
          The modern call scheduling app
        </p>
        <p className="text-xs font-normal text-neutral-600 md:text-sm dark:text-neutral-400">
          &rarr;
        </p>
      </div>
      <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center"
        opacity={1}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />


      
    </div> */}

        </div>

        <Meteors number={20} />
      </div>
    </BackgroundLines>
  );
}


const Icon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      className="h-4 w-4 text-white stroke-2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
      />
    </svg>
  );
};


