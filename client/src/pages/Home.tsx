import { APP_LOGO } from "@/const";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle, Twitter, Zap, Lock, TrendingUp, Gift, BarChart3, Users, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground dark:bg-black dark:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 dark:bg-black/80 backdrop-blur-md border-b border-border dark:border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={APP_LOGO} alt="Solvex" className="w-10 h-10" />
            <span className="text-xl font-bold tracking-tight">SOLVEX</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm hover:text-accent transition-colors">
              Features
            </a>
            <a href="#faq" className="text-sm hover:text-accent transition-colors">
              FAQ
            </a>
            <a href="https://x.com/solvexio" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent transition-colors">
              Twitter
            </a>
            <a href="https://t.me/solvexannouncements" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent transition-colors">
              Telegram
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://four.meme" target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300">
                Fair Launch
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 dark:bg-white/5 rounded-full blur-3xl"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
              transition: "transform 0.1s ease-out",
            }}
          />
          <div
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 dark:bg-white/5 rounded-full blur-3xl"
            style={{
              transform: `translateY(${-scrollY * 0.3}px)`,
              transition: "transform 0.1s ease-out",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="mb-8 animate-fade-in">
            <img src={APP_LOGO} alt="Solvex" className="w-24 h-24 mx-auto mb-6 opacity-0 animate-[fadeIn_0.8s_ease-out_0.2s_forwards]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
            THE ULTIMATE
            <br />
            ON-CHAIN TRADING
            <br />
            EXPERIENCE
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 dark:text-white/70 max-w-2xl mx-auto mb-8 opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
            Experience seamless and secure transactions directly on the blockchain with Solvex Trading Tools. Our decentralized, user-centric, and precise solutions give you the ultimate edge in trading.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-[fadeIn_0.8s_ease-out_0.8s_forwards]">
            <a href="https://four.meme" target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-base font-semibold transition-all duration-300 hover:scale-105">
                <ExternalLink className="w-4 h-4 mr-2" />
                Fair Launch on four.meme
              </Button>
            </a>
            <a href="https://t.me/solvexannouncements" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="px-8 py-6 text-base font-semibold border-accent/50 dark:border-white/20 hover:bg-accent/10 transition-all duration-300">
                <MessageCircle className="w-4 h-4 mr-2" />
                Join Telegram
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative py-20 md:py-32 border-t border-border dark:border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest text-accent dark:text-white/60 uppercase mb-4">STATISTICS</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Unparalleled Performance.
              <br />
              Unrivalled Results.
              <br />
              Experience the Solvex Difference.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{ label: "Trade Volume", value: "Coming Soon", icon: BarChart3 },
              { label: "Total Users", value: "Coming Soon", icon: Users },
              { label: "Total Trades", value: "Coming Soon", icon: ArrowRight },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative p-8 rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 hover:bg-card/80 dark:hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 dark:hover:shadow-white/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-accent/5 dark:group-hover:from-white/5 dark:group-hover:to-white/5 rounded-lg transition-all duration-300" />
                <div className="relative">
                  <div className="text-4xl mb-4"><stat.icon className="w-8 h-8" /></div>
                  <p className="text-sm text-foreground/60 dark:text-white/60 mb-2">{stat.label}</p>
                  <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 md:py-32 border-t border-border dark:border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest text-accent dark:text-white/60 uppercase mb-4">FEATURES</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Why Choose Solvex?
            </h2>
            <p className="text-lg text-foreground/70 dark:text-white/70 max-w-2xl mx-auto">
              Experience the superior performance of our advanced technology, ensuring you stay ahead in every transaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Lightning Fast Execution",
                description: "Trade with millisecond precision on-chain. Our optimized routing ensures your orders execute at the best possible prices.",
                icon: Zap,
              },
              {
                title: "Secure & Decentralized",
                description: "Your funds remain in your control. Full custody with no intermediaries. Trade directly from your wallet.",
                icon: Lock,
              },
              {
                title: "Advanced Analytics",
                description: "Real-time market data, advanced charting tools, and AI-powered insights to make informed trading decisions.",
                icon: TrendingUp,
              },
              {
                title: "Top-Tier Referral Program",
                description: "Unlock passive earnings with our generous referral rewards. Save 10% on trading fees and earn commissions.",
                icon: Gift,
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 hover:bg-card/80 dark:hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 dark:hover:shadow-white/10"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-foreground/70 dark:text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 md:py-32 border-t border-border dark:border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest text-accent dark:text-white/60 uppercase mb-4">TESTIMONIALS</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              What People Say About Solvex
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Solvex has completely transformed my trading experience. The execution speed is unmatched.",
                author: "Alex T.",
                role: "Active Trader",
              },
              {
                quote: "Finally, a platform that puts security and user control first. Highly recommended.",
                author: "Jordan M.",
                role: "Crypto Investor",
              },
              {
                quote: "The referral program is incredible. I'm earning passive income while trading.",
                author: "Sam K.",
                role: "Community Member",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 hover:bg-card/80 dark:hover:bg-white/10 transition-all duration-300"
              >
                <p className="text-foreground/80 dark:text-white/80 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-foreground/60 dark:text-white/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-20 md:py-32 border-t border-border dark:border-white/10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest text-accent dark:text-white/60 uppercase mb-4">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "Is Solvex safe?",
                a: "Yes. Solvex is a decentralized platform where you maintain full control of your funds. We use industry-leading security practices and smart contract audits to ensure your assets are protected.",
              },
              {
                q: "What is the minimum amount needed to start trading?",
                a: "You can start trading with any amount. There's no minimum requirement. However, consider gas fees when making small transactions.",
              },
              {
                q: "How much does Solvex charge?",
                a: "We offer competitive trading fees. Referral members receive a 10% discount on all trading fees. Check our platform for current fee structure.",
              },
              {
                q: "How do I join the referral program?",
                a: "Simply sign up on Solvex and you'll automatically be eligible for our referral program. Share your unique referral link and earn commissions on referred trades.",
              },
              {
                q: "What slippage and gas settings do you recommend?",
                a: "We recommend starting with standard slippage settings (0.5-1%) and letting our algorithm optimize gas prices. You can adjust these based on market conditions.",
              },
              {
                q: "Will Solvex continue if my device is offline?",
                a: "Yes. Solvex is a decentralized, on-chain platform. Your orders execute on the blockchain regardless of your device status once submitted.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group p-6 rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 hover:bg-card/80 dark:hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <summary className="flex items-center justify-between font-semibold text-lg">
                  {faq.q}
                  <span className="text-accent dark:text-white/60 group-open:rotate-180 transition-transform duration-300">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-foreground/70 dark:text-white/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 border-t border-border dark:border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to Trade Like a Pro?
          </h2>
          <p className="text-lg text-foreground/70 dark:text-white/70 max-w-2xl mx-auto mb-8">
            Join thousands of traders already using Solvex for superior trading performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://four.meme" target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-base font-semibold transition-all duration-300 hover:scale-105">
                <ExternalLink className="w-4 h-4 mr-2" />
                Fair Launch Now
              </Button>
            </a>
            <a href="https://t.me/solvexannouncements" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="px-8 py-6 text-base font-semibold border-accent/50 dark:border-white/20 hover:bg-accent/10 transition-all duration-300">
                <MessageCircle className="w-4 h-4 mr-2" />
                Join Community
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border dark:border-white/10 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={APP_LOGO} alt="Solvex" className="w-8 h-8" />
                <span className="font-bold">SOLVEX</span>
              </div>
              <p className="text-sm text-foreground/60 dark:text-white/60">
                The ultimate on-chain trading experience.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60 dark:text-white/60">
                <li>
                  <a href="https://four.meme" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    Fair Launch
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-accent transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-accent transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-foreground/60 dark:text-white/60">
                <li>
                  <a href="https://x.com/solvexio" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://t.me/solvexannouncements" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Telegram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Token</h4>
              <ul className="space-y-2 text-sm text-foreground/60 dark:text-white/60">
                <li>Token: $SOLVEX</li>
                <li>
                  <a href="https://four.meme" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    Launch on four.meme
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border dark:border-white/10 pt-8 text-center text-sm text-foreground/60 dark:text-white/60">
            <p>© 2025 Solvex. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Global Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: currentColor;
          opacity: 0.3;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          opacity: 0.5;
        }

        /* Selection color */
        ::selection {
          background-color: currentColor;
          color: var(--background);
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
}
