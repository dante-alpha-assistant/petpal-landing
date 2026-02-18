import FAQ from './FAQ.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-gray-950/80 border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <span className="text-xl font-bold">PetPal</span>
          <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
          <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How It Works</a>
          <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</a>
          <a href="#get-started" className="text-sm text-gray-400 hover:text-white transition-colors">Get Started</a>
          </div>
          <a href="#get-started" className="px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors">Get Your PetPal Smart Collar</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
        <div className="max-w-4xl mx-auto text-center py-24 md:py-32 px-6 relative">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">Your Pet's Health Guardian — 24/7 AI Monitoring That Catches Problems Before They Start</h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">PetPal keeps your beloved companion healthy and happy by using AI-powered smart collar sensors to proactively monitor their well-being, alerting you to issues before they become serious.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#get-started" className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-lg font-medium transition-colors">Get Your PetPal Smart Collar</a>
            <a href="#how-it-works" className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-gray-700 rounded-xl text-lg font-medium transition-colors">See How It Works</a>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="border-y border-gray-800/50 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-8 text-sm">
          <span className="text-gray-500">Trusted by thousands of pet parents and veterinary professionals:</span>
          <span className="text-gray-600 font-medium">WaggedOut Pet Supplies</span>
          <span className="text-gray-600 font-medium">Healthy Paws Clinic</span>
          <span className="text-gray-600 font-medium">Pawsitive Living</span>
          <span className="text-gray-600 font-medium">VetriConnect</span>
        </div>
      </section>

      {/* Problem */}
      <section className="max-w-6xl mx-auto py-20 md:py-28 px-6" id="problem">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Is your pet silently struggling? Don't wait for symptoms to appear.</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Many pet health issues develop gradually, making them hard to spot until they're advanced. You deserve clarity and proactive solutions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
          <div className="text-3xl mb-3">😟</div>
          <h4 className="font-semibold text-white mb-2">Hidden Health Concerns</h4>
          <p className="text-gray-400 text-sm">It's tough to know if your pet is feeling unwell until symptoms are obvious, often delaying crucial treatment.</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
          <div className="text-3xl mb-3">⏰</div>
          <h4 className="font-semibold text-white mb-2">Missed Early Detection</h4>
          <p className="text-gray-400 text-sm">Routine vet visits are important, but don't provide continuous monitoring to catch subtle changes.</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
          <div className="text-3xl mb-3">❓</div>
          <h4 className="font-semibold text-white mb-2">Uncertainty & Anxiety</h4>
          <p className="text-gray-400 text-sm">Constantly worrying about your pet's health without clear data can be stressful and overwhelming.</p>
        </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-20 bg-gradient-to-b from-blue-600/5 to-transparent">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">PetPal: Your Pet's 24/7 Health Guardian</h2>
          <p className="text-gray-400 text-lg leading-relaxed">PetPal provides continuous, intelligent monitoring of your pet's key health indicators, empowering you to detect problems early and ensure prompt veterinary attention when needed.</p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto py-20 md:py-28 px-6" id="features">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
          <div className="text-3xl mb-4">🔔</div>
          <h3 className="text-lg font-semibold text-white mb-2">Proactive Health Alerts</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Receive immediate notifications on your phone for abnormal vital signs or activity patterns, letting you act swiftly.</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
          <div className="text-3xl mb-4">🐾</div>
          <h3 className="text-lg font-semibold text-white mb-2">Detailed Activity Tracking</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Understand your pet's daily movement, sleep quality, and play time to ensure they're staying active and rested.</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
          <div className="text-3xl mb-4">✦</div>
          <h3 className="text-lg font-semibold text-white mb-2">Seamless Telehealth Integration</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Connect directly with certified veterinarians via the app for advice on your pet's data or urgent concerns.</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
          <div className="text-3xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-white mb-2">Personalized Health Insights</h3>
          <p className="text-gray-400 text-sm leading-relaxed">AI-driven analytics provide tailored reports and trends, helping you make informed decisions about your pet's care.</p>
        </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-gray-900/30" id="how-it-works">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold">Caring for Your Pet, Simplified in 3 Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
          <h4 className="font-semibold text-white mb-2">Attach the Smart Collar</h4>
          <p className="text-gray-400 text-sm">Easily fit the lightweight PetPal smart collar onto your pet. It starts collecting data immediately.</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
          <h4 className="font-semibold text-white mb-2">Monitor via PetPal App</h4>
          <p className="text-gray-400 text-sm">View real-time activity, sleep, and vital sign data on your personalized PetPal dashboard.</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
          <h4 className="font-semibold text-white mb-2">Get Early Health Insights</h4>
          <p className="text-gray-400 text-sm">Receive AI-powered alerts and connect with vets if unusual patterns indicate a potential issue.</p>
        </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto py-20 md:py-28 px-6" id="pricing">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose the PetPal Plan That Fits Your Family</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Every plan includes the PetPal Smart Collar and access to our powerful health monitoring app.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-900 border-gray-800 border rounded-2xl p-8 flex flex-col">
          
          <h4 className="text-xl font-bold text-white">Starter</h4>
          <div className="mt-4 mb-2"><span className="text-4xl font-bold text-white">\$19</span><span className="text-gray-500">/month</span></div>
          <p className="text-sm text-gray-400 mb-6">Essential monitoring for newfound peace of mind.</p>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Smart Collar Device Included</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Basic Activity & Sleep Tracking</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Real-time Vital Sign Monitoring</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>AI-powered Anomaly Detection</li>
          </ul>
          <a href="#get-started" className="bg-white/10 hover:bg-white/20 block text-center text-white py-3 rounded-xl font-medium transition-colors">Start Monitoring Now</a>
        </div>
        <div className="bg-blue-600/10 border-blue-500/50 ring-1 ring-blue-500/20 border rounded-2xl p-8 flex flex-col">
          <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">Most Popular</div>
          <h4 className="text-xl font-bold text-white">Pro</h4>
          <div className="mt-4 mb-2"><span className="text-4xl font-bold text-white">\$39</span><span className="text-gray-500">/month</span></div>
          <p className="text-sm text-gray-400 mb-6">Comprehensive care with advanced insights and vet access.</p>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Everything in Starter</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Historical Data & Trend Analysis</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Monthly Personalized Health Reports</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Unlimited In-App Telehealth Consults</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Priority Alert Notifications</li>
          </ul>
          <a href="#get-started" className="bg-blue-600 hover:bg-blue-500 block text-center text-white py-3 rounded-xl font-medium transition-colors">Go Pro Today</a>
        </div>
        <div className="bg-gray-900 border-gray-800 border rounded-2xl p-8 flex flex-col">
          
          <h4 className="text-xl font-bold text-white">Clinic Partner</h4>
          <div className="mt-4 mb-2"><span className="text-4xl font-bold text-white">Custom</span><span className="text-gray-500">/mo</span></div>
          <p className="text-sm text-gray-400 mb-6">Tailored solutions for veterinary clinics and multi-pet households.</p>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>All Pro Features</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Multiple Pet Management</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Clinic Dashboard Access</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>Dedicated Account Manager</li>
            <li className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">✓</span>API Integration Options</li>
          </ul>
          <a href="#get-started" className="bg-white/10 hover:bg-white/20 block text-center text-white py-3 rounded-xl font-medium transition-colors">Contact Sales</a>
        </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">What People Say</p>
            <h2 className="text-3xl md:text-4xl font-bold">Loved by early adopters</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-300 text-sm italic mb-4">"PetPal caught an irregular heartbeat in my golden retriever before I noticed any symptoms. Thanks to the early alert, we got him to the vet and he's now on medication, healthy as ever. It saved his life!"</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">S</div>
            <div>
              <p className="text-white font-medium text-sm">Sarah M.</p>
              <p className="text-gray-500 text-xs">Pet Owner</p>
            </div>
          </div>
          <div className="mt-3 text-xs text-blue-400 font-medium">Prevented serious health issue</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-300 text-sm italic mb-4">"As a vet, I often wish owners had more data. PetPal provides invaluable insights that help us diagnose and treat faster. It reduced our diagnostic time by 30% for several patients."</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">D</div>
            <div>
              <p className="text-white font-medium text-sm">Dr. Alex C.</p>
              <p className="text-gray-500 text-xs">Veterinarian</p>
            </div>
          </div>
          <div className="mt-3 text-xs text-blue-400 font-medium">30% reduction in diagnostic time</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-300 text-sm italic mb-4">"My cat, Luna, is usually very active. PetPal showed a significant dip in her activity levels for two days straight, prompting me to check her out. Turns out, she had a minor infection that was easily treated thanks to the early warning."</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">D</div>
            <div>
              <p className="text-white font-medium text-sm">David L.</p>
              <p className="text-gray-500 text-xs">Cat Parent</p>
            </div>
          </div>
          <div className="mt-3 text-xs text-blue-400 font-medium">Detected subtle infection early</div>
        </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto py-20 md:py-28 px-6" id="faq">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold">Frequently asked questions</h2>
        </div>
        <FAQ />
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-blue-600/10 to-transparent" id="get-started">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Give Your Best Friend the Gift of Health</h2>
          <p className="text-gray-400 text-lg mb-8">Join the thousands of pet parents who trust PetPal to provide proactive, intelligent care for their beloved companions.</p>
          <a href="#" className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl text-lg font-medium transition-colors">Order Your PetPal Collar Today</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <span className="font-bold text-lg">PetPal</span>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-600 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-gray-600 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-gray-600 text-sm">© 2026 PetPal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
