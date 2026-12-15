import { motion } from "framer-motion";
import { ArrowUpRight, PenTool, PanelsTopLeft } from "lucide-react";

const serviceCards = [
  {
    icon: PenTool,
    tag: "UI / UX DESIGN",
    title: "Interface & Experience Design",
    text: "Research-led design that turns complex problems into clear, intuitive and user-friendly digital experiences.",
    items: [
      ["Product Flows", "Map journeys, tasks and interactions."],
      ["Design Systems", "Reusable components and visual rules."],
      ["Prototyping", "Test ideas before development."],
      ["UX Audits", "Improve usability and conversion."],
    ],
  },
  {
    icon: PanelsTopLeft,
    tag: "WORDPRESS",
    title: "WordPress Design & Builds",
    text: "Custom WordPress experiences with thoughtful layouts, responsive systems and an easy content workflow.",
    items: [
      ["Block Themes", "Flexible sections and clean editing."],
      ["Responsive UI", "Consistent across every screen."],
      ["CMS Setup", "Simple, practical content management."],
      ["Performance", "Fast, accessible and maintainable."],
    ],
  },
];

export function Services() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020d1d] text-[#aebed2]">
      <section className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-32 md:px-10 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(77,126,190,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(77,126,190,.055)_1px,transparent_1px)] bg-size-[56px_56px]" />
          <div className="absolute left-1/2 top-20 h-90 w-180 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(32,93,167,.12),transparent_68%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-5 flex h-7 w-full max-w-[520px] items-center justify-between border border-[#5b8bcc]/15 px-3">
            <span className="text-[8px] font-bold tracking-[0.18em] text-[#6f9fd2]">CAPABILITIES / WHAT I OFFER</span>
            <span className="h-0.5 w-12 bg-[#367fc7] shadow-[0_0_10px_rgba(54,127,199,.7)]" />
          </div>

          <h1 className="text-[46px] leading-[0.94] font-black tracking-[-2.5px] md:text-[68px]">
            <span className="text-[#2f72cf]">FOCUSED</span>
            <br />
            <span className="text-white">SERVICES.</span>
          </h1>

          <p className="mt-5 max-w-[470px] text-[10px] leading-5 text-[#91a1b7] md:text-[12px]">
            I combine strategy, interaction design and modern web delivery to
            create focused digital experiences that are clear, useful and
            production-ready.
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex h-8 items-center gap-2 rounded-[3px] border border-[#5b9ae2]/25 bg-[#0c2a4b]/70 px-3 text-[9px] font-semibold text-[#91b9e7]"
          >
            View Services <ArrowUpRight size={12} />
          </motion.button>
        </motion.div>

        <div className="relative z-10 mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {serviceCards.map((card, cardIndex) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + cardIndex * 0.12 }}
                whileHover={{ y: -4 }}
                className="border border-[#5b8bcc]/14 bg-[#09182a]/75 p-5 md:p-6"
              >
                <div className="mb-5 flex h-10 items-center justify-between border-b border-[#5b8bcc]/10 pb-4">
                  <span className="rounded-sm bg-[#1b63ad]/20 px-2 py-1 text-[7px] font-bold tracking-[0.12em] text-[#78a8d8]">{card.tag}</span>
                  <Icon className="text-[#6e9ecb]" size={16} strokeWidth={1.4} />
                </div>

                <h2 className="text-[16px] font-bold text-[#91bbea]">{card.title}</h2>
                <p className="mt-2 max-w-[410px] text-[9px] leading-5 text-[#8295aa]">{card.text}</p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {card.items.map(([title, text]) => (
                    <div key={title} className="min-h-[64px] border border-[#5b8bcc]/10 bg-[#071526]/40 p-3">
                      <h3 className="text-[9px] font-bold text-[#91aeca]">{title}</h3>
                      <p className="mt-1 text-[7px] leading-3.5 text-[#72879c]">{text}</p>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="relative z-10 mt-4 flex min-h-[110px] items-center justify-between overflow-hidden border border-[#5b8bcc]/14 bg-[#09182a]/65 px-6 py-5"
        >
          <div>
            <p className="text-[8px] font-bold tracking-[0.12em] text-[#668aad]">PROJECT ENQUIRY</p>
            <h2 className="mt-2 max-w-[520px] text-[16px] font-bold leading-6 text-[#91bbea] md:text-[18px]">
              Need help bringing your idea into focus and turning it into an interface?
            </h2>
            <p className="mt-2 text-[8px] text-[#71869c]">Tell me about your goals, users and timeline.</p>
          </div>
          <motion.a
            href="/contact"
            whileHover={{ x: 3 }}
            className="ml-4 flex h-9 shrink-0 items-center gap-2 rounded-[3px] bg-[#2777c5] px-4 text-[9px] font-semibold text-white no-underline"
          >
            Start a project <ArrowUpRight size={12} />
          </motion.a>
        </motion.article>
      </section>

      <footer className="border-t border-[#5b8bcc]/10 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between text-[8px] text-[#6684a2]">
          <div><b className="block text-[9px] text-[#789abb]">ALEESHA</b><span>UI/UX Designer / WordPress Developer</span></div>
          <div className="flex gap-4"><a className="text-inherit no-underline" href="/">Home</a><a className="text-inherit no-underline" href="/about">About</a><a className="text-inherit no-underline" href="/services">Services</a><a className="text-inherit no-underline" href="/work">Work</a><a className="text-inherit no-underline" href="/contact">Contact</a></div>
        </div>
      </footer>
    </main>
  );
}
