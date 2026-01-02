'use client'
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu"
import { cn } from "../utils/cn";
import Link from "next/link";
import { HeroParallax } from "@/components/ui/hero-parallax";


function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    return (
        <>
            <div className={cn("fixed top-10  inset-x-0 max-w-2xl mx-auto space-x-7  z-50", className)}>
                <Menu setActive={setActive}   >
                    <Link href={"/"} className="">
                        <MenuItem setActive={setActive} active={active} item="Home">
                            <div className="  text-sm grid grid-cols-2 gap-10 p-4">
                                <ProductItem
                                    title="Algochurn"
                                    href="https://stunning-sundae-58e363.netlify.app/#"
                                    src="https://stunning-sundae-58e363.netlify.app/#"
                                    description="Prepare for tech interviews like never before."
                                /></div>
                        </MenuItem>

                    </Link>

                    <MenuItem setActive={setActive} active={active} item="About">
                        <div className="flex flex-col space-y-4 text-sm">
                            <HoveredLink href="/web-dev">Web Development</HoveredLink>
                            <HoveredLink href="/interface-design">Interface Design</HoveredLink>
                            <HoveredLink href="/seo">Search Engine Optimization</HoveredLink>
                            <HoveredLink href="/branding">Branding</HoveredLink>
                        </div>
                    </MenuItem>
                    <MenuItem setActive={setActive} active={active} item="Carts">

                    </MenuItem>

                    <MenuItem setActive={setActive} active={active} item="Services">

                    </MenuItem>
                </Menu>
            </div>
        </>
    )
}

export default Navbar;