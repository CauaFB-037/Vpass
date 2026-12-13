
import { Link } from 'react-router-dom'
import {
  Fingerprint,
  Send,
  Cpu,
  ShieldCheck,
  Network,
  Lock,
  Shield,
  EyeOff,
  Info,
  Ruler,
  KeyRound,
  UserRoundX,
  Ban,
  Smartphone,
  Lightbulb,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Fingerprint,
    title: 'Password Hashing',
    description:
      'The password is processed locally in your browser using the SHA-1 algorithm, generating a unique hash.',
  },
  {
    number: '02',
    icon: Send,
    title: 'Secure Prefix Request',
    description:
      'Only the first five characters of the generated hash are sent to the Have I Been Pwned API.',
  },
  {
    number: '03',
    icon: Cpu,
    title: 'Local Comparison',
    description:
      'The API returns matching hash suffixes, which are compared locally against the remaining characters of your password hash.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Security Result',
    description:
      'Vpass informs you whether your password was found in known data breaches.',
  },
]

const securityFeatures = [
  {
    icon: Lock,
    title: 'No Password Storage',
    description:
      'Vpass does not store the passwords entered during verification.',
  },
  {
    icon: Shield,
    title: 'Local Processing',
    description:
      "The SHA-1 hash is generated directly in the user's browser.",
  },
  {
    icon: EyeOff,
    title: 'Partial Hash Sharing',
    description:
      'Only five characters of the hash are sent to the external API.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy Focused',
    description:
      'The original password and complete hash are not sent to the Have I Been Pwned API.',
  },
]

const recommendations = [
  {
    icon: Ruler,
    title: 'Use at least 16 characters',
    description: 'Longer passwords are generally harder to guess.',
  },
  {
    icon: KeyRound,
    title: 'Mix different characters',
    description:
      'Combine uppercase letters, lowercase letters, numbers and special symbols.',
  },
  {
    icon: UserRoundX,
    title: 'Avoid personal information',
    description:
      'Never use birthdays, names or predictable information.',
  },
  {
    icon: Ban,
    title: 'Never reuse passwords',
    description: 'Create a unique password for every account.',
  },
  {
    icon: Lock,
    title: 'Use a Password Manager',
    description: 'Store and manage your credentials securely.',
  },
  {
    icon: Smartphone,
    title: 'Enable Two-Factor Authentication',
    description: 'Add another layer of protection to your accounts.',
  },
]

function About() {
  return (
    <main className="flex-1 bg-[#050505] text-white">

      {/* HERO */}
      <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">

          <div className="w-16 h-16 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-8 shadow-[0_0_36px_rgba(0,163,255,0.18)]">
            <ShieldCheck size={32} className="text-[#00a8ff]" />
          </div>

          <span className="text-xs font-mono text-[#00a8ff] uppercase tracking-[0.2em] mb-4">
            About Vpass
          </span>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Your Password Security Matters.
          </h1>

          <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
            Vpass is a password security tool designed to help users identify
            whether their credentials have appeared in known data breaches.
            Our goal is to promote digital awareness and encourage safer
            password practices.
          </p>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-20 max-w-7xl mx-auto border-t border-zinc-900">

        <div className="mb-12">
          <span className="text-xs font-mono text-[#00a8ff] uppercase tracking-widest">
            Architecture
          </span>

          <h2 className="text-2xl md:text-3xl font-semibold mt-2">
            How does it work?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          {steps.map((step) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="bg-[#0b0b0b] border border-zinc-800 rounded-lg p-6 flex flex-col hover:border-[#00a8ff]/60 transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm text-[#00a8ff]">
                    {step.number}
                  </span>

                  <Icon size={21} className="text-zinc-400" />
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {step.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            )
          })}

        </div>

        {/* K-ANONYMITY */}
        <div className="bg-[#0d0d0d] border border-zinc-800 rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center gap-4">

          <div className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
            <Network size={22} className="text-[#00a8ff]" />
          </div>

          <div>
            <h3 className="font-semibold mb-1">
              Powered by k-Anonymity
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed">
              The k-Anonymity model allows querying the breach database
              without transmitting your original password or its complete
              hash. Only a partial hash prefix is shared with the API.
            </p>
          </div>

        </div>
      </section>

      {/* SECURITY */}
      <section className="py-20 bg-[#080808] border-y border-zinc-900">
        <div className="px-6 max-w-7xl mx-auto">

          <div className="mb-12">
            <span className="text-xs font-mono text-[#00a8ff] uppercase tracking-widest">
              Privacy & Trust
            </span>

            <h2 className="text-2xl md:text-3xl font-semibold mt-2">
              Why is Vpass safe?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

            {securityFeatures.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="bg-[#0b0b0b] border border-zinc-800 rounded-lg p-6 flex items-start gap-4"
                >
                  <Icon
                    size={22}
                    className="text-[#00a8ff] mt-0.5 shrink-0"
                  />

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}

          </div>

          {/* SECURITY NOTICE */}
          <div className="border border-zinc-800 rounded-lg p-6 bg-[#050505] flex items-start gap-4">
            <Info size={20} className="text-zinc-400 shrink-0 mt-0.5" />

            <p className="text-sm text-zinc-400 leading-relaxed">
              <strong className="text-zinc-300">Security Notice:</strong>{' '}
              No tool can guarantee absolute security. Breach verification
              depends on an external service (Have I Been Pwned API) and
              only reflects breaches included in its database. Your overall
              protection also relies on your own security practices.
            </p>
          </div>

        </div>
      </section>

      {/* BEST PRACTICES */}
      <section className="px-6 py-20 max-w-7xl mx-auto">

        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono text-[#00a8ff] uppercase tracking-widest">
            Best Practices
          </span>

          <h2 className="text-2xl md:text-3xl font-semibold mt-2 mb-4">
            Build Better Password Habits.
          </h2>

          <p className="text-zinc-400 leading-relaxed">
            A strong password is your first line of defense against
            unauthorized access. Follow these recommendations to improve
            your account security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

          {recommendations.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-[#0b0b0b] border border-zinc-800 rounded-lg p-6 hover:border-[#00a8ff]/50 transition-colors"
              >
                <Icon size={23} className="text-[#00a8ff] mb-4" />

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}

        </div>

        {/* RECOMMENDATION */}
        <div className="bg-[#0d0d0d] border border-zinc-800 rounded-lg p-6 flex items-center gap-4">
          <Lightbulb size={23} className="text-[#00a8ff] shrink-0" />

          <p className="text-sm text-zinc-400 leading-relaxed">
            <strong className="text-zinc-300">Recommendation:</strong>{' '}
            Always use random, unique passwords, preferably generated
            and stored by a trusted password manager.
          </p>
        </div>

      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 max-w-7xl mx-auto border-t border-zinc-900">

        <div className="bg-[#0b0b0b] border border-zinc-800 rounded-lg p-8 md:p-12 text-center max-w-3xl mx-auto shadow-[0_0_36px_rgba(0,163,255,0.10)]">

          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Take Control of Your Digital Security.
          </h2>

          <p className="text-zinc-400 mb-8 leading-relaxed">
            Check your password security and take the first step toward
            better digital protection.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#00a8ff] text-black font-semibold px-6 py-3 rounded-lg hover:bg-[#38b8ff] transition-colors"
          >
            <span>Check Your Password</span>
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default About
