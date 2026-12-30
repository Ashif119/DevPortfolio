import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Wow Fashions',
    description: 'E-commerce Flutter app for fashion retail with product browsing, cart functionality, and order management. Built with GetX state management and integrates Tabby/Tamara for flexible payment options. Features responsive design and smooth animations for an engaging shopping experience.',
    screenshots: [
      'https://play-lh.googleusercontent.com/dNYUxgRSYXx2SFurryOWmDvckE4GSpk0grY-h9Ktm584uHEnS70Oz_ieOOsM2brDd1nTI6tekC2olDF3KLMf=h600',
      'https://play-lh.googleusercontent.com/xi6VL_82-7M26HZ15QMC1Pyw9BbPzLOv29i0FTlalGEJWGDLuX7nMnTucUceO7LSp7cpuWdGF-YXjuRQx6kqXac=h600',
      'https://play-lh.googleusercontent.com/KeC-JXrOm2Gk5LR_OwSUFgwY3Ki6qZmUGaeqb43PGddrucJZ0mb1oHi8jueHsY3LUlqTEPFQsMY5ZbCu53dAQA=h600',
    ],
    tech: ['Flutter', 'GetX', 'Dart', 'Tabby', 'Tamara'],
    github: 'https://github.com/Ashif119/WowFashions',
    live: 'https://play.google.com/store/apps/details?id=com.wow.fashion',
    liveLabel: 'Play Store',
  },
  {
    title: 'Bubble Pay',
    description: 'Android fintech app supporting Recharge, Bill Pay, DMT and AEPS, with REST API integration and Firebase Auth for secure transactions. Published on the Play Store with 100K+ downloads; performance improved through optimized threading and reduced screen load times.',
    screenshots: [
      'https://play-lh.googleusercontent.com/jb8koK6dL43L7CbUJji4YDYOB-gnosqBU19dJMoF8tHGkPlE7erAKa6BeAGXvuPaSPEcHTi1wzWLPvcGaopX=h600',
      'https://play-lh.googleusercontent.com/f2nWO7jSY3lLtXOyjyH6TqylVTPRk5Pkij65iZJNsonVMpvODyGozNAKMPEPYSbALbFCD2tPrpdNKg1b-bjPZg=h600',
      'https://play-lh.googleusercontent.com/i18ps4iNOtqTSlM--Im7s93F1nlwdwcX6j0AeStJrlGOKYpC0J9DV-sSua1FGvOi51Sdf4ySw3Zd3d2vN8hILQ=h600',
    ],
    tech: ['Android', 'Java', 'XML', 'MVVM', 'Firebase', 'Dagger-Hilt'],
    github: 'https://github.com/Ashif119/BubblePay',
    live: 'https://play.google.com/store/apps/details?id=com.solution.bubleid.in',
    liveLabel: 'Play Store',
  },
  {
    title: 'We Save More',
    description: 'Recharge and bill payment app integrating 7 payment gateways (PhonePe, Paytm, PayU, Zaakpay, UPI, AllUPI, Razorpay) plus NSDL/CMS APIs for real-time transaction processing. Built with MVVM and Dagger-Hilt, with 100K+ downloads on Google Play.',
    image: 'https://picsum.photos/seed/wesavemore/800/600',
    tech: ['Android', 'Kotlin', 'XML', 'MVVM', 'Firebase', 'Dagger-Hilt'],
    github: 'https://github.com/Ashif119/WeSaveMore',
    live: '#',
  },
  {
    title: 'AI-C Crypto App',
    description: 'Crypto app for secure transactions, staking and swaps across BTC, BNB, TRX, ETH, POL and USDT using blockchain SDKs and REST APIs. Includes encrypted wallet creation and in-app transaction signing, and reached 100K+ registered users and 50K monthly active users.',
    image: 'https://picsum.photos/seed/ai-crypto/800/600',
    tech: ['Android', 'Kotlin', 'XML', 'MVVM', 'Firebase', 'Dagger-Hilt', 'Coroutines'],
    github: 'https://github.com/Ashif119/AICryptoApp',
    live: '#',
  },
  {
    title: 'ModernQRScanner',
    description: 'A production-quality QR & Barcode Scanner built with Jetpack Compose, Clean Architecture, and CameraX + ML Kit for real-time detection. Uses a throttled ImageAnalysis pipeline to prevent frame backlog and maintain smooth scanning performance, with Room-backed scan history following a single-source-of-truth pattern.',
    image: 'https://picsum.photos/seed/qrscanner/800/600',
    tech: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit', 'Hilt', 'Room'],
    github: 'https://github.com/Ashif119/ModernQRScanner',
    live: '#',
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative glass-panel rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                {project.screenshots ? (
                  <div className="h-full flex items-center justify-center gap-3 p-3 bg-slate-900 transform group-hover:scale-105 transition-transform duration-700">
                    {project.screenshots.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        className="h-full min-w-0 object-contain rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-mono px-3 py-1 bg-slate-800 rounded-full text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                    <Github size={18} /> Code
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                    <ExternalLink size={18} /> {project.liveLabel ?? 'Live Demo'}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}