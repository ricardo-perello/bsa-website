import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#0a0a0a] to-[#1a1a1a] text-white py-12 md:py-16 lg:py-20 border-t border-[#6366f1]/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">
                <span className="gradient-text">BSA</span>
                <span className="text-white"> EPFL</span>
              </h3>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                Empowering the next generation of blockchain innovators through education, collaboration, and hands-on experience.
              </p>
            </div>
            <div className="flex space-x-3 md:space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-xl flex items-center justify-center text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300 hover-lift"
              >
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-xl flex items-center justify-center text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300 hover-lift"
              >
                <span className="sr-only">GitHub</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-xl flex items-center justify-center text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300 hover-lift"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-white">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link href="/about" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Events
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Articles
                </Link>
              </li>
              <li>
                <Link href="/startups" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Startups
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Team
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-white">Resources</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link href="#" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Blockchain Basics
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Developer Resources
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Research Papers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-[#6366f1] rounded-full group-hover:scale-150 transition-transform"></span>
                  Crypto News
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-white">Contact</h3>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <MapPin size={18} className="md:w-5 md:h-5 text-[#6366f1] mt-0.5 flex-shrink-0" />
                <div className="text-sm md:text-base text-gray-400">
                  <p>EPFL Innovation Park</p>
                  <p>Lausanne, Switzerland</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Mail size={18} className="md:w-5 md:h-5 text-[#6366f1] flex-shrink-0" />
                <a href="mailto:info@bsa-epfl.ch" className="text-sm md:text-base text-gray-400 hover:text-white transition-colors duration-200">
                  info@bsa-epfl.ch
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#6366f1]/20 mt-8 md:mt-12 pt-6 md:pt-8 text-center">
          <p className="text-xs md:text-sm text-gray-400">
            © {new Date().getFullYear()} Blockchain Student Association. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

