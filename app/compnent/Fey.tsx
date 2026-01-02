import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export function MacbookScrollDemo() {
  return (
    <div className="w-full overflow-hidden bg-white ">
      <MacbookScroll
        title={
          <span>
            This Macbook is built with Tailwindcss. <br /> No kidding.
          </span>
        }
        badge={
          <a href="">
            <Badge className="h-10 w-10 -rotate-12 transform" />
          </a>
        }
        src={"https://i.gifer.com/3q63.gif"}
         showGradient={false}
      />
    </div>
  );
}
// Peerlist logo
const Badge = ({ className }: { className?: string }) => {
  return (
  <img
      src=""
      alt="logo"
      width={24}
      height={24}
      className={className}
    />
  );
};
