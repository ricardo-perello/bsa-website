"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Users, Rocket, BookOpen, Globe, Zap } from "lucide-react"
import EventsSection from "@/components/events/EventsSection"
import StartupsSection from "@/components/startups/StartupsSection"
import ArticlesSection from "@/components/articles/ArticlesSection"
import BSAHeroLogoParticles from "@/components/bsa-logo-particles-hero"
import { useEffect, useRef } from "react"

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null)
  const joinRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate')
        }
      })
    }, observerOptions)

    const scrollTriggers = document.querySelectorAll('.scroll-trigger')
    scrollTriggers.forEach((trigger) => observer.observe(trigger))

    return () => {
      scrollTriggers.forEach((trigger) => observer.unobserve(trigger))
    }
  }, [])

  return (
    <main className="flex flex-col min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
      
      <BSAHeroLogoParticles />

      {/* About Section */}
      <section ref={aboutRef} id="about" className="py-12 md:py-16 bg-gradient-to-b from-transparent to-[#0a0a0a]/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="scroll-trigger">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-full text-sm text-[#6366f1] mb-4 md:mb-6">
                <Code size={16} />
                <span>About BSA</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 lg:mb-8 text-white leading-tight">
                Empowering the Next Generation of
                <span className="gradient-text block">Blockchain Innovators</span>
              </h2>
              <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6 leading-relaxed">
                The Blockchain Student Association (BSA) at EPFL is a student-led organization dedicated to promoting
                blockchain technology and its applications. We organize workshops, hackathons, and networking events to
                connect students with industry professionals.
              </p>
              <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 leading-relaxed">
                Our mission is to educate, inspire, and empower the next generation of blockchain innovators and
                leaders through hands-on experience and real-world projects.
              </p>
              <Button asChild size="lg" className="w-full md:w-auto bg-gradient-to-r from-[#6366f1] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#ec4899] text-white border-0 px-8 py-3 text-base md:text-lg font-semibold hover-lift">
                <Link href="/about" className="flex items-center gap-2 justify-center">
                  Learn More <ArrowRight size={20} />
                </Link>
              </Button>
            </div>
            
            <div className="scroll-trigger" style={{ animationDelay: '0.2s' }}>
              <div className="glass rounded-2xl p-6 md:p-8 border border-[#6366f1]/20">
                <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-white">What We Do</h3>
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-start gap-3 md:gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#6366f1] to-[#7c3aed] rounded-xl flex items-center justify-center">
                      <BookOpen size={20} className="md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-semibold text-white mb-1 md:mb-2">Educational Workshops</h4>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">Regular workshops on blockchain technology, smart contract development, and DeFi protocols</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 md:gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] rounded-xl flex items-center justify-center">
                      <Users size={20} className="md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-semibold text-white mb-1 md:mb-2">Networking Events</h4>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">Connect with industry professionals, researchers, and like-minded students</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 md:gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#ec4899] to-[#f59e0b] rounded-xl flex items-center justify-center">
                      <Rocket size={20} className="md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-semibold text-white mb-1 md:mb-2">Hackathons & Projects</h4>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">Hands-on experience building blockchain applications and innovative solutions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <EventsSection />

      {/* Startups Section */}
      <StartupsSection />

      {/* Latest Articles Section */}
      <ArticlesSection />

      {/* Join Us Section */}
      <section ref={joinRef} id="join" className="py-12 md:py-16 bg-gradient-to-t from-[#0a0a0a] to-transparent">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="scroll-trigger">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-full text-sm text-[#6366f1] mb-4 md:mb-6">
              <Globe size={16} />
              <span>Join Our Community</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 lg:mb-8 text-white leading-tight">
              Ready to Build the
              <span className="gradient-text block">Future of Web3?</span>
            </h2>
            <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
              Become a member of the Blockchain Student Association and get access to exclusive events, 
              resources, networking opportunities, and hands-on experience with cutting-edge technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-8 md:mb-12">
              <Button asChild size="lg" className="w-full sm:w-auto bg-gradient-to-r from-[#6366f1] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#ec4899] text-white border-0 px-6 md:px-8 py-3 text-base md:text-lg font-semibold hover-lift">
                <Link href="/join" className="flex items-center gap-2 justify-center">
                  <Zap size={18} className="md:w-5 md:h-5" />
                  Join Us Today
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1] hover:text-white px-6 md:px-8 py-3 text-base md:text-lg font-semibold hover-lift">
                <Link href="/events" className="flex items-center gap-2 justify-center">
                  <Users size={18} className="md:w-5 md:h-5" />
                  Explore Events
                </Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-16">
              <div className="glass rounded-xl p-4 md:p-6 border border-[#6366f1]/20">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 md:mb-2">500+</div>
                <div className="text-sm md:text-base text-gray-300">Active Members</div>
              </div>
              <div className="glass rounded-xl p-4 md:p-6 border border-[#6366f1]/20">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 md:mb-2">50+</div>
                <div className="text-sm md:text-base text-gray-300">Events Hosted</div>
              </div>
              <div className="glass rounded-xl p-4 md:p-6 border border-[#6366f1]/20">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 md:mb-2">20+</div>
                <div className="text-sm md:text-base text-gray-300">Startups Launched</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

