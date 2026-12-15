import { motion } from "framer-motion";

const projects = [
  {
    index: "01",
    tag: "CASE STUDY",
    title: "Portfolio Analytics",
    description: "A clear portfolio analytics workspace for monitoring assets and performance.",
    type: "analytics",
  },
  {
    index: "02",
    tag: "BRAND / WEBSITE",
    title: "Editorial Architecture Studio",
    description: "A refined digital home for a modern architecture and interior studio.",
    type: "architecture",
  },
  {
    index: "03",
    tag: "CASE STUDY",
    title: "Multi-Brand Component System",
    description: "A flexible interface system for consistent products across multiple brands.",
    type: "system",
  },
  {
    index: "04",
    tag: "UX / UI",
    title: "Digital Product Storefront",
    description: "A clean storefront experience focused on discovery and conversion.",
    type: "store",
  },
];

function AnalyticsPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#dfe8f1] p-3 text-[#1e344b]">
      <div className="h-full border border-[#bccada] bg-[#eef3f7]">
        <div className="flex h-5 items-center gap-2 border-b border-[#c3cfda] px-2">
          <span className="text-[5px] font-bold">PORTFOLIO ANALYTICS</span><span className="ml-auto h-1 w-10 rounded bg-[#bdcad6]" />
        </div>
        <div className="grid h-[calc(100%-20px)] grid-cols-[22%_78%]">
          <div className="border-r border-[#c8d3de] p-2"><span className="mb-2 block h-4 w-12 rounded-sm bg-[#23415d]" /><span className="mb-1 block h-1 w-10 bg-[#b2c0cd]" /><span className="mb-1 block h-1 w-8 bg-[#b2c0cd]" /></div>
          <div className="p-2">
            <div className="mb-2 grid grid-cols-3 gap-1"><i className="h-7 rounded-sm bg-white" /><i className="h-7 rounded-sm bg-white" /><i className="h-7 rounded-sm bg-white" /></div>
            <div className="relative h-[58px] border border-[#d0dae3] bg-white">
              {[4, 10, 7, 16, 12, 19, 25, 21].map((h, i) => <i key={i} className="absolute bottom-2 w-[5px] rounded-t-sm bg-[#5c88ad]" style={{ left: `${12 + i * 10}%`, height: h }} />)}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 180 60"><polyline points="8,46 32,38 55,42 80,23 105,30 130,14 154,20 174,8" fill="none" stroke="#3f77a8" strokeWidth="1.5" /></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchitecturePreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#ece6da]">
      <div className="absolute left-4 top-4 z-10"><b className="block text-[16px] leading-4 font-bold text-[#30291f]">Space &amp;<br />Form</b><span className="mt-2 block h-px w-12 bg-[#9b8d78]" /></div>
      <div className="absolute bottom-0 right-0 h-full w-[68%] bg-[linear-gradient(90deg,rgba(91,75,57,.16)_1px,transparent_1px),linear-gradient(rgba(91,75,57,.12)_1px,transparent_1px),linear-gradient(135deg,#b4a58f,#d8d0c1)] bg-[size:14px_14px,14px_14px,100%_100%]">
        <div className="absolute bottom-0 left-5 h-[75%] w-[36px] rounded-t-full bg-[#766553]" />
        <div className="absolute bottom-0 right-5 h-[52%] w-[48px] bg-[#a99a82]" />
        <div className="absolute right-16 top-8 h-8 w-8 rounded-full border border-[#eee7d8]" />
      </div>
    </div>
  );
}

function SystemPreview() {
  return (
    <div className="h-full bg-[#edf2f5] p-3">
      <div className="grid h-full grid-cols-3 gap-2">
        {["#1f5e95", "#885cb2", "#d09b27"].map((color, index) => (
          <div key={color} className="rounded-sm border border-[#ccd6df] bg-white p-2">
            <span className="mb-2 block h-2 w-8 rounded-sm" style={{ background: color }} />
            <div className="grid grid-cols-2 gap-1"><i className="h-8 rounded-sm bg-[#dfe7ed]" /><i className="h-8 rounded-sm bg-[#eef2f5]" /></div>
            <span className="mt-2 block h-1.5 w-full bg-[#aebbc6]" /><span className="mt-1 block h-1.5 w-2/3 bg-[#cbd4dc]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function StorePreview() {
  return (
    <div className="h-full overflow-hidden bg-[#f2f5f7]">
      <div className="flex h-5 items-center border-b border-[#dae2e7] bg-white px-3"><span className="text-[5px] font-bold text-[#24384c]">TOOLS FOR BETTER DESIGN</span><span className="ml-auto h-2 w-8 rounded-full bg-[#dce5eb]" /></div>
      <div className="grid h-[calc(100%-20px)] grid-cols-[68%_32%]">
        <div className="grid grid-cols-3 gap-2 p-3">
          {["#9ac4dd", "#dfba75", "#a6a8c8"].map((color) => <div key={color} className="rounded-sm border border-[#dae3e8] bg-white p-2"><i className="block h-12 w-full" style={{ background: color }} /><span className="mt-2 block h-1.5 w-10 bg-[#7d92a3]" /></div>)}
        </div>
        <div className="m-2 ml-0 rounded-sm border border-[#dae3e8] bg-white p-2"><span className="block h-2 w-10 bg-[#506f89]" /><i className="mt-3 block h-12 rounded-sm bg-[#dfe7eb]" /><span className="mt-2 block h-6 w-full rounded-sm bg-[#2a72ad]" /></div>
      </div>
    </div>
  );
}

function ProjectPreview({ type }: { type: string }) {
  if (type === "analytics") return <AnalyticsPreview />;
  if (type === "architecture") return <ArchitecturePreview />;
  if (type === "system") return <SystemPreview />;
  return <StorePreview />;
}

export function Work() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020d1d] text-[#aebed2]">
      <section className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-32 md:px-10 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(77,126,190,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(77,126,190,.055)_1px,transparent_1px)] bg-[size:56px_56px]" />
        </div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
          <div className="mb-5 flex h-7 w-full max-w-[520px] items-center justify-between border border-[#5b8bcc]/15 px-3">
            <span className="text-[8px] font-bold tracking-[0.18em] text-[#6f9fd2]">SELECTED WORK / CASE STUDIES</span>
            <span className="h-0.5 w-12 bg-[#367fc7] shadow-[0_0_10px_rgba(54,127,199,.7)]" />
          </div>

          <div className="flex items-end justify-between gap-6">
            <h1 className="text-[46px] leading-[0.94] font-black tracking-[-2.5px] md:text-[68px]"><span className="text-[#2f72cf]">PROJECT</span><br /><span className="text-white">SHOWCASE.</span></h1>
            <motion.a href="/contact" whileHover={{ scale: 1.03 }} className="mb-2 hidden h-8 items-center rounded-[3px] bg-[#2777c5] px-4 text-[9px] font-semibold text-white no-underline md:flex">All Project <span className="ml-2">↗</span></motion.a>
          </div>

          <p className="mt-5 max-w-[470px] text-[10px] leading-5 text-[#91a1b7] md:text-[12px]">Explore interface systems, digital products and brand-led websites designed around real users and clear outcomes.</p>
        </motion.div>

        <div className="relative z-10 mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + index * 0.1 }} whileHover={{ y: -5 }} className="group border border-[#5b8bcc]/14 bg-[#09182a]/70 p-4">
              <div className="mb-3 flex items-center justify-between"><span className="text-[7px] font-bold tracking-[0.12em] text-[#668bb2]">{project.tag}</span><span className="text-[8px] text-[#668bb2]">{project.index}</span></div>
              <div className="h-[180px] overflow-hidden border border-[#5b8bcc]/12 md:h-[210px]"><ProjectPreview type={project.type} /></div>
              <h2 className="mt-4 text-[13px] font-bold text-[#91bbea]">{project.title}</h2>
              <p className="mt-2 max-w-[430px] text-[8px] leading-4 text-[#7d91a7]">{project.description}</p>
              <div className="mt-4 flex gap-2"><span className="border border-[#5b8bcc]/10 px-2 py-1 text-[7px] text-[#668bb0]">UX Architecture</span><span className="border border-[#5b8bcc]/10 px-2 py-1 text-[7px] text-[#668bb0]">Interface Design</span></div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#5b8bcc]/10 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between text-[8px] text-[#6684a2]"><div><b className="block text-[9px] text-[#789abb]">ALEESHA</b><span>UI/UX Designer / WordPress Developer</span></div><div className="flex gap-4"><a className="text-inherit no-underline" href="/">Home</a><a className="text-inherit no-underline" href="/about">About</a><a className="text-inherit no-underline" href="/services">Services</a><a className="text-inherit no-underline" href="/work">Work</a><a className="text-inherit no-underline" href="/contact">Contact</a></div></div>
      </footer>
    </main>
  );
}
