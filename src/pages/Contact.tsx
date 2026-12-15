import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const serviceOptions = ["UX / UI Design", "WordPress Website", "UX Audit", "Ongoing Support"];

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#020d1d] text-[#aebed2]">
      <section className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-32 md:px-10 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(77,126,190,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(77,126,190,.055)_1px,transparent_1px)] bg-[size:56px_56px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-5 flex h-7 w-full max-w-[520px] items-center justify-between border border-[#5b8bcc]/15 px-3">
            <span className="text-[8px] font-bold tracking-[0.18em] text-[#6f9fd2]">AVAILABLE PROJECTS / START A CONVERSATION</span>
            <span className="h-0.5 w-12 bg-[#367fc7] shadow-[0_0_10px_rgba(54,127,199,.7)]" />
          </div>

          <h1 className="text-[46px] leading-[0.94] font-black tracking-[-2.5px] md:text-[68px]">
            <span className="text-[#2f72cf]">START A</span>
            <br />
            <span className="text-white">PROJECT.</span>
          </h1>

          <p className="mt-5 max-w-[470px] text-[10px] leading-5 text-[#91a1b7] md:text-[12px]">
            Share your project, idea or challenge. I’ll help you turn it into a clear,
            practical and thoughtful digital experience.
          </p>
        </motion.div>

        <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 md:grid-cols-[38%_62%]">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="border border-[#5b8bcc]/14 bg-[#09182a]/70 p-5"
          >
            <div className="border-b border-[#5b8bcc]/10 pb-5">
              <p className="text-[7px] font-bold tracking-[0.14em] text-[#668aad]">EMAIL ME</p>
              <a href="mailto:hello@aleesha.design" className="mt-3 flex items-center gap-2 text-[11px] font-bold text-[#91bbea] no-underline">
                <Mail size={12} /> hello@aleesha.design
              </a>
            </div>

            <div className="border-b border-[#5b8bcc]/10 py-5">
              <p className="text-[7px] font-bold tracking-[0.14em] text-[#668aad]">AVAILABILITY</p>
              <p className="mt-3 text-[9px] leading-5 text-[#8295aa]">Currently available for selected freelance projects and product collaborations.</p>
            </div>

            <div className="pt-5">
              <p className="text-[7px] font-bold tracking-[0.14em] text-[#668aad]">CONNECT</p>
              <div className="mt-3 flex gap-2">
                {["in", "dr", "be"].map((item) => (
                  <a key={item} href="#" className="grid h-8 w-8 place-items-center rounded-sm border border-[#5b8bcc]/14 text-[8px] font-bold text-[#91b9e7] no-underline">{item}</a>
                ))}
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="border border-[#5b8bcc]/14 bg-[#09182a]/70 p-5 md:p-6"
          >
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="text-[7px] font-bold tracking-[0.12em] text-[#668aad]">
                  YOUR NAME
                  <input required name="name" placeholder="Full name" className="mt-2 h-9 w-full border border-[#5b8bcc]/14 bg-[#061526]/80 px-3 text-[9px] font-normal normal-case tracking-normal text-[#bdd0e4] outline-none placeholder:text-[#58718d] focus:border-[#4e8fcf]" />
                </label>
                <label className="text-[7px] font-bold tracking-[0.12em] text-[#668aad]">
                  EMAIL ADDRESS
                  <input required name="email" type="email" placeholder="you@example.com" className="mt-2 h-9 w-full border border-[#5b8bcc]/14 bg-[#061526]/80 px-3 text-[9px] font-normal normal-case tracking-normal text-[#bdd0e4] outline-none placeholder:text-[#58718d] focus:border-[#4e8fcf]" />
                </label>
              </div>

              <fieldset className="mt-5 border-0 p-0">
                <legend className="mb-2 text-[7px] font-bold tracking-[0.12em] text-[#668aad]">PROJECT TYPE</legend>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input type="radio" name="projectType" value={option} className="peer sr-only" />
                      <span className="inline-flex h-7 items-center border border-[#5b8bcc]/14 px-3 text-[8px] text-[#7f9ab6] peer-checked:border-[#2777c5] peer-checked:bg-[#2777c5] peer-checked:text-white">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="mt-5 block text-[7px] font-bold tracking-[0.12em] text-[#668aad]">
                PROJECT DETAILS
                <textarea required name="message" placeholder="Briefly tell me about your project, goals and timeline" className="mt-2 h-24 w-full resize-none border border-[#5b8bcc]/14 bg-[#061526]/80 px-3 py-3 text-[9px] font-normal normal-case tracking-normal text-[#bdd0e4] outline-none placeholder:text-[#58718d] focus:border-[#4e8fcf]" />
              </label>

              <div className="mt-5 flex items-center justify-between">
                <p className={`text-[8px] text-[#88b5df] transition-opacity ${sent ? "opacity-100" : "opacity-0"}`}>Thank you — your message is ready.</p>
                <motion.button
                  type="submit"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-9 items-center gap-2 rounded-[3px] border-0 bg-[#2777c5] px-4 text-[9px] font-semibold text-white"
                >
                  Send Inquiry <ArrowUpRight size={12} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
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
