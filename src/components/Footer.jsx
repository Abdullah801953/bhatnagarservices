"use client";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
       

       

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
           <div>
            <Image src={'/logo.png'} width={90} height={90} alt="logo"/><h3 className="font-semibold text-gray-900 mb-4">BHATNAGAR SERVICES</h3>
            <p>Your trusted partner for comprehensive insurance solutions in New Delhi.</p>
            <span className="uppercase font-bold opacity-40">Bhatnagar Services</span>
            <Instagram className="inline" size={20}/>
            <Facebook className="inline" size={20}/>
            <Twitter className="inline" size={20}/>
            <Youtube className="inline" size={20}/>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-600">
              <li>About Us</li>
              <li>Health Insurance</li>
              <li>Life Insurance</li>
              <li>Motor Insurance</li>
              <li>Claims</li>
              <li>Partners</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Premium Calculator</li>
              <li>Learning Center</li>
              <li>Blog</li>
              <li>FAQ</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-600">
              <li>RZ-798, Main Sagar Pur, New Delhi - 110046</li>
              <li>+91 93501 35876</li>
              <li>service@bhatnagar@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-300 mb-8"></div>

        {/* Footer Bottom */}
        <div className="text-center text-gray-600">
          <div className="mb-4">
            © 2025 Bhatnagar Services. All rights reserved.
          </div>
          
          <div className="space-y-1 flex flex-col items-center">
            <div className="font-medium">Designed by</div>
            <div className="space-y-1">
              <Image src={"/logo2.png"} width={150} height={150} alt="logo"/>
            </div>
            <div className="text-sm mt-2">
              Transforming digital experiences with innovative design
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}