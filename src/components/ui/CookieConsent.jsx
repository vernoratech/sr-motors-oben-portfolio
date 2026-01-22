import { useState, useEffect } from "react";
import Button from "./Button";
import { ShieldCheck, MoveRight } from "lucide-react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      const consent = localStorage.getItem("sr_cookie_consent");
      const consentTime = localStorage.getItem("sr_cookie_consent_time");

      // Logic: Show if no consent or if consent is older than 24 hours
      if (!consent || !consentTime) {
        // Small delay to ensure the enter animation plays smoothly after page load
        setTimeout(() => setIsVisible(true), 500);
        return;
      }

      const now = Date.now();
      const timeElapsed = now - parseInt(consentTime, 10);
      const oneDay = 24 * 60 * 60 * 1000;

      if (timeElapsed > oneDay) {
        localStorage.removeItem("sr_cookie_consent");
        localStorage.removeItem("sr_cookie_consent_time");
        setTimeout(() => setIsVisible(true), 500);
      }
    };

    checkConsent();
  }, []);

  const accept = () => {
    // Trigger exit animation first
    setIsExiting(true);

    // Wait for animation to finish before hiding and saving
    setTimeout(() => {
      localStorage.setItem("sr_cookie_consent", "true");
      localStorage.setItem("sr_cookie_consent_time", Date.now().toString());
      setIsVisible(false);
      setIsExiting(false);
    }, 600); // Matches the animation duration
  };

  if (!isVisible) return null;

  return (
    <>
      <style>{`
        @keyframes bike-enter {
          0% { 
            transform: translateX(-150%) skewX(-30deg); 
            opacity: 0; 
          }
          70% { 
            transform: translateX(10%) skewX(10deg); 
            opacity: 1; 
          }
          100% { 
            transform: translateX(0) skewX(0); 
            opacity: 1; 
          }
        }
        
        @keyframes bike-exit {
          0% { 
            transform: translateX(0) skewX(0); 
            opacity: 1; 
          }
          20% { 
            transform: translateX(-10%) skewX(-10deg); 
            opacity: 1; 
          }
          100% { 
            transform: translateX(200%) skewX(45deg); 
            opacity: 0; 
          }
        }

        .animate-bike-enter {
          animation: bike-enter 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-bike-exit {
          animation: bike-exit 0.6s ease-in forwards;
        }
      `}</style>

      <div
        className={`fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:w-[450px] z-50 
          bg-bg-secondary border-l-4 border-accent rounded-r-xl rounded-bl-xl shadow-2xl overflow-hidden
          ${isExiting ? "animate-bike-exit" : "animate-bike-enter"}
        `}
      >
        {/* Speed lines background decoration */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-2 left-0 w-full h-1 bg-white transform -skew-x-45 translate-x-1/2"></div>
          <div className="absolute bottom-4 left-0 w-3/4 h-2 bg-white transform -skew-x-45 -translate-x-1/4"></div>
        </div>

        <div className="p-4 md:p-6 relative z-10">
          <div className="flex items-start gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-accent/20 rounded-full shrink-0">
              <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="text-text-primary font-bold text-base md:text-lg mb-1 uppercase tracking-wide italic">
                Full Throttle Privacy
              </h3>
              <p className="text-text-secondary text-sm mb-3 md:mb-4 leading-relaxed">
                We use cookies to supercharge your ride. Session valid for 24h.
              </p>

              <div className="flex gap-3">
                <Button onClick={accept} className="w-full md:w-auto text-sm">
                  Accept & Ride <MoveRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookieConsent;
