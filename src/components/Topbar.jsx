import React from 'react';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';

const WhatsAppIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.004 2.667C8.64 2.667 2.669 8.637 2.669 16c0 2.371.642 4.69 1.858 6.71L2.667 29.333l6.78-1.775A13.3 13.3 0 0 0 16.004 29.333c7.363 0 13.33-5.97 13.33-13.333S23.367 2.667 16.004 2.667Zm0 2.667c5.89 0 10.664 4.776 10.664 10.666 0 5.89-4.775 10.667-10.664 10.667a10.62 10.62 0 0 1-5.388-1.464l-.387-.232-3.994 1.046 1.064-3.889-.253-.4A10.62 10.62 0 0 1 5.333 16c0-5.89 4.776-10.666 10.671-10.666Zm-3.245 5.019c-.2 0-.527.075-.803.373-.276.3-1.052 1.028-1.052 2.505 0 1.478 1.077 2.908 1.226 3.11.15.2 2.1 3.21 5.1 4.376.713.275 1.27.44 1.704.563.716.205 1.368.176 1.883.107.574-.08 1.769-.723 2.018-1.42.25-.698.25-1.295.175-1.42-.075-.124-.276-.2-.576-.348-.3-.15-1.775-.876-2.05-.977-.275-.1-.476-.149-.676.15-.2.3-.773.977-.95 1.177-.176.2-.351.225-.651.075-.3-.15-1.265-.466-2.41-1.487-.891-.795-1.493-1.775-1.668-2.075-.176-.3-.019-.462.131-.611.135-.134.3-.35.45-.524.15-.176.2-.3.3-.5.1-.2.05-.374-.025-.524-.075-.15-.676-1.628-.927-2.228-.243-.585-.49-.505-.676-.514l-.575-.01Z" />
    </svg>
);

const Topbar = () => {
    return (
        <div className="bg-primary text-white py-2 px-4 transition-colors duration-300 border-b border-white/10">
            <div className="max-w-7xl mx-auto flex flex-wrap justify-end items-center gap-x-6 gap-y-2 text-[10px] sm:text-[12px] md:text-[13px] font-semibold">
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <button className="flex items-center gap-1.5 hover:text-white/80 transition-colors whitespace-nowrap cursor-default">
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call Us</span>
                            <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
                        </button>
                        
                        {/* Dropdown Menu */}
                        <div className="absolute top-full -left-2 mt-1 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 py-2 opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-200 z-[100] origin-top">
                            <a 
                                href="tel:+919096424364" 
                                className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                            >
                                <Phone className="w-3.5 h-3.5 opacity-50" />
                                +91 9096424364
                            </a>
                            <a 
                                href="tel:+919730489571" 
                                className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2"
                            >
                                <Phone className="w-3.5 h-3.5 opacity-50" />
                                +91 9730489571
                            </a>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    <a
                        href="mailto:info@achieveracademy.edu"
                        className="hidden md:flex items-center gap-1.5 hover:text-white/80 transition-colors whitespace-nowrap"
                    >
                        <Mail className="w-3.5 h-3.5" />
                        <span>info@achieveracademy.edu</span>
                    </a>
                    <a
                        href="https://wa.me/919096424364"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-white/80 transition-colors whitespace-nowrap"
                    >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-green-400" />
                        <span>WhatsApp</span>
                    </a>
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=18.182112133112913,74.60925064245424"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-white/80 transition-colors whitespace-nowrap"
                    >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Map</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Topbar;
