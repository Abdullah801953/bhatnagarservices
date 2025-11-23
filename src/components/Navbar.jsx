"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const INSURANCE_ITEMS = [
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "General Insurance",
  "Travel Insurance",
  "Business Insurance",
  "Pet Insurance",
  "Investment Plans",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [insuranceDropdownOpen, setInsuranceDropdownOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLoginClick = () => {
    router.push("/auth");
    setMobileOpen(false);
  };

  const handleGetStartedClick = () => {
    router.push("/contact");
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all ${
        isScrolled ? "backdrop-blur-md bg-white/5 shadow-sm" : "bg-white"
      }`}
    >
      <nav className="w-full px-4 flex items-center justify-between h-20">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-md leading-5 flex items-center gap-2"
        >
          <Image src="/logo-png.png" width={80} height={80} alt="logo" />
          BHATNAGAR
          <br />
          SERVICES
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-6 text-gray-700 font-medium">
          <Link className="hover:text-blue-600 transition-colors" href="/">
            Home
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/about">
            About
          </Link>

          {/* ShadCN Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-1 text-md hover:text-blue-600 transition-colors"
              >
                Insurance Plans <ChevronDown size={16} />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-64 bg-white">
              {INSURANCE_ITEMS.map((item, i) => (
                <div key={item}>
                  <DropdownMenuItem asChild>
                    <Link
                      href={`/plans/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="cursor-pointer w-full"
                    >
                      {item}
                    </Link>
                  </DropdownMenuItem>
                  {i === 2 && <DropdownMenuSeparator />}
                </div>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link className="hover:text-blue-600 transition-colors" href="/calculator">
            Calculator
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/claims">
            Claims
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/resources">
            Resources
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/partners">
            Partners
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/blog">
            Blog
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/faq">
            FAQ
          </Link>
          <Link className="hover:text-blue-600 transition-colors" href="/contact">
            Contact
          </Link>
        </ul>

        {/* CTA Buttons */}
        <div className="flex gap-3">
          <Button
            className="hidden lg:block rounded-full"
            size="lg"
            onClick={handleLoginClick}
            variant="outline"
          >
            Login
          </Button>

          <Button 
            className="hidden lg:block rounded-full" 
            size="lg"
            onClick={handleGetStartedClick}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Sheet */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
            >
              <Menu size={26} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[85vw] max-w-[400px] p-0">
            <SheetHeader className="p-6 border-b">
              <SheetTitle className="text-left text-xl">Menu</SheetTitle>
            </SheetHeader>
            
            {/* Scrollable Content */}
            <div className="h-[calc(100vh-80px)] overflow-y-auto">
              <div className="p-6 space-y-6">
                {/* Insurance Plans Dropdown */}
                <div className="space-y-3">
                  <button
                    onClick={() => setInsuranceDropdownOpen(!insuranceDropdownOpen)}
                    className="flex justify-between items-center w-full text-left font-semibold text-lg hover:text-blue-600 transition-colors"
                  >
                    <span>Insurance Plans</span>
                    {insuranceDropdownOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  
                  {insuranceDropdownOpen && (
                    <div className="pl-4 space-y-2 border-l-2 border-gray-200 ml-2">
                      {INSURANCE_ITEMS.map((item) => (
                        <Link
                          key={item}
                          href={`/plans/${item.toLowerCase().replace(/\s+/g, "-")}`}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-gray-600 hover:text-blue-600 transition-colors text-base"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Other Links */}
                <div className="space-y-4">
                  <div className="font-semibold text-lg text-gray-900">Quick Links</div>
                  <div className="space-y-3">
                    {["Home", "About", "Calculator", "Claims", "Resources", "Partners", "Blog", "FAQ", "Contact"].map((item) => (
                      <Link
                        key={item}
                        href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                        onClick={() => setMobileOpen(false)}
                        className="block font-medium text-gray-700 hover:text-blue-600 transition-colors py-2 text-base"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3 pt-6 border-t">
                  <Button
                    className="w-full rounded-full"
                    onClick={handleLoginClick}
                    variant="outline"
                    size="lg"
                  >
                    Login
                  </Button>
                  <Button
                    className="w-full rounded-full bg-blue-600 hover:bg-blue-700"
                    onClick={handleGetStartedClick}
                    size="lg"
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}