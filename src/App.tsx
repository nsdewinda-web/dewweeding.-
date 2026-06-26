/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SplashCover from './components/SplashCover';
import MainHeader from './components/MainHeader';
import Countdown from './components/Countdown';
import Calendar from './components/Calendar';
import WeddingGroomBride from './components/WeddingGroomBride';
import RundownTimeline from './components/RundownTimeline';
import LocationMap from './components/LocationMap';
import InvitedGuests from './components/InvitedGuests';
import RSVPForm from './components/RSVPForm';
import ContactFooter from './components/ContactFooter';
import FallingPetals from './components/FallingPetals';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync fullscreen state if changed via escape key or system actions
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Intersection observer for premium slide-up fade animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
      }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [isOpen]);

  const handleOpenEnvelope = () => {
    setIsOpen(true);

    // Smooth scroll down to main content directly
    setTimeout(() => {
      const target = document.getElementById('main-header');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1300);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn(`Error exiting fullscreen: ${err.message}`);
      });
      setIsFullscreen(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-earth-dark text-slate-800">
      
      {/* Dynamic ambient white petal storm running in the background */}
      {isOpen && <FallingPetals />}

      {/* Screen 1: Outer Splash Screen envelope cover */}
      <SplashCover 
        onOpen={handleOpenEnvelope} 
        isOpen={isOpen} 
        isFullscreen={isFullscreen} 
        onToggleFullscreen={toggleFullscreen} 
      />

      {/* Main application body gets revealed only when opened (or scrolling) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col mx-auto max-w-md bg-earth-beige shadow-2xl relative border-x border-earth-cream overflow-hidden"
          >
            {/* Screen 2: Main header of wedding */}
            <div className="reveal-on-scroll">
              <MainHeader />
            </div>

            {/* Screen 3: Time Countdown */}
            <div className="reveal-on-scroll">
              <Countdown />
            </div>

            {/* Screen 4: Calendar Grid Display */}
            <div className="reveal-on-scroll">
              <Calendar />
            </div>

            {/* Screen 5: Groom & Bride Family Silsilah profiles */}
            <div className="reveal-on-scroll">
              <WeddingGroomBride />
            </div>

            {/* Screen 6: General Timeline rundown events */}
            <div className="reveal-on-scroll">
              <RundownTimeline />
            </div>

            {/* Screen 7: Location Coordinates & Navigation map anchors */}
            <div className="reveal-on-scroll">
              <LocationMap />
            </div>

            {/* Screen 8: Honorary Invited relative lists */}
            <div className="reveal-on-scroll">
              <InvitedGuests />
            </div>

            {/* Screen 9: Interactive RSVP questionnaire & formal color swatches */}
            <div className="reveal-on-scroll">
              <RSVPForm />
            </div>

            {/* Screen 10: Phone & Whatsapp Directory Dialers & Scrollback Anchor */}
            <div className="reveal-on-scroll">
              <ContactFooter />
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
