import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const cards = [
  {
    tag: "DESIGN",
    title: "UX/UX Product Design",
    text: "Research-led design that turns complex problems into clear, intuitive and useful digital experiences.",
  },
  {
    tag: "DEVELOPMENT",
    title: "WordPress Web Design",
    text: "Custom WordPress experiences with thoughtful layouts, responsive systems and an easy content workflow.",
  },
];

const workItems = [
  ["01", "Discovery & Scope", "Research and define the right problem."],
  ["02", "UX Architecture", "Structure flows, hierarchy and content."],
  ["03", "Visual System", "Create a focused, consistent interface."],
  ["04", "WordPress Build", "Bring the experience to a flexible website."],
];

export function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020d1d] text-[#aebed2]">
      <section className="relative mx-auto min-h-[560px] max-w-[1200px] px-5 pt-32 md:px-10 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(77,126,190,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(77,126,190,.055)_1px,transparent_1px)] bg-[size:56px_56px]" />
          <div className="absolute left-1/2 top-20 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(32,93,167,.12),transparent_68%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-[620px]"
        >
          <div className="mb-5 flex h-7 w-full max-w-[520px] items-center justify-between border border-[#5b8bcc]/15 px-3">
            <span className="text-[8px] font-bold tracking-[0.18em] text-[#6f9fd2]">ABOUT ME / PERSONAL INTRO</span>
            <span className="h-0.5 w-12 bg-[#367fc7] shadow-[0_0_10px_rgba(54,127,199,.7)]" />
          </div>

          <h1 className="text-[46px] leading-[0.94] font-black tracking-[-2.5px] text-[#7bb0e9] md:text-[68px]">
            DESIGN
            <br />
            <span className="text-white">WITH INTENT.</span>
          </h1>

          <p className="mt-5 max-w-[460px] text-[10px] leading-5 text-[#91a1b7] md:text-[12px]">
            I'm Aleesha, an independent UI/UX designer with expertise in UX
            and web design. I help businesses grow by creating practical,
            user-friendly digital experiences.
          </p>

          <p className="mt-3 max-w-[420px] text-[9px] leading-4 text-[#71869f] md:text-[11px]">
            My work blends strategic thinking, clean interface design and
            a strong focus on how users interact with the product.
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex h-8 items-center gap-2 rounded-[3px] border border-[#5b9ae2]/25 bg-[#0c2a4b]/70 px-3 text-[9px] font-semibold text-[#91b9e7]"
          >
            Explore More <ChevronRight size={12} />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="absolute bottom-0 right-[-70px] hidden h-[500px] w-[500px] md:block"
        >
          <motion.img
            src="/main-image.png"
            alt="Aleesha profile illustration"
            className="h-full w-full object-contain object-bottom"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-10 md:px-10">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + index * 0.12 }}
              className="relative min-h-[145px] border border-[#5b8bcc]/14 bg-[#09182a]/75 p-6"
            >
              <span className="absolute right-5 top-4 text-[8px] text-[#527da9]">{card.tag}</span>
              <h2 className="text-[16px] font-bold text-[#91bbea]">{card.title}</h2>
              <p className="mt-3 max-w-[400px] text-[9px] leading-5 text-[#8295aa]">{card.text}</p>
              <div className="mt-5 flex items-center gap-5 border-t border-[#5b8bcc]/10 pt-3 text-[7px] text-[#6687a9]">
                <span>UX PROCESS</span>
                <span>Design System</span>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-5"
        >
          <h2 className="mb-4 text-[28px] font-black tracking-[-1px] text-[#91bbea]">How I Work</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {workItems.map(([number, title, text]) => (
              <article
                key={number}
                className="min-h-[105px] border border-[#5b8bcc]/12 bg-[#07182b]/70 px-4 py-4"
              >
                <div className="mb-3 flex justify-between text-[7px] text-[#6388ad]"><b className="font-normal">{title}</b><span>{number}</span></div>
                <p className="text-[8px] leading-4 text-[#7e91a8]">{text}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
