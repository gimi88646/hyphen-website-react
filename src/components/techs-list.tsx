import { Android, Ansible, Anthropic, Apache, AWS, Azure, ChatGPT, ClaudeAI, Clerk, CSS3, DigitalOcean, Docker, EC2, ExpressJsLight, Figma, Firebase, FlaskLight, Gatsby, Go, GoogleCloud, GraphQL, Java, Jenkins, Jest, Kubernetes, Linux, MaterialUI, MongoDB, MySQL, NextJs, NodeJs, NumPy, PostgreSQL, Python, PyTorch, React, Redis, Sass, Serverless, Spring, Supabase, TailwindCSS, Tensorflow, TypeScript } from "developer-icons";

export function TechsList() {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="container ">
        <div className="flex justify-center my-9">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium">
            <span className="uppercase tracking-wider bg-gradient-to-r from-[#c63cea] via-[#d135d3] to-[#eb248f] inline-block text-transparent bg-clip-text">
              TECHS WE WORK ON
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center">
        {/* First list - scrolling left */}
        <div className="wrapper">
          <div className="item item1"><NextJs className="w-12 h-12 text-primary" /></div>
          <div className="item item2"><React className="w-12 h-12 text-primary" /></div>
          <div className="item item3"><Gatsby className="w-12 h-12 text-primary" /></div>
          <div className="item item4"><Sass className="w-12 h-12 text-primary" /></div>
          <div className="item item5"><TailwindCSS className="w-12 h-12 text-primary" /></div>
          <div className="item item6"><CSS3 className="w-12 h-12 text-primary" /></div>
          <div className="item item7"><MaterialUI className="w-12 h-12 text-primary" /></div>
          <div className="item item8"><Apache className="w-12 h-12 text-primary" /></div>
          <div className="item item9"><Azure className="w-12 h-12 text-primary" /></div>
          <div className="item item10"><Clerk className="w-12 h-12 text-primary" /></div>
          <div className="item item11"><DigitalOcean className="w-12 h-12 text-primary" /></div>
          <div className="item item12"><Firebase className="w-12 h-12 text-primary" /></div>
          <div className="item item13"><ExpressJsLight className="w-12 h-12 text-primary" /></div>
          <div className="item item14"><EC2 className="w-12 h-12 text-primary" /></div>
          <div className="item item15"><Python className="w-12 h-12 text-primary" /></div>
          <div className="item item16"><FlaskLight className="w-12 h-12 text-primary" /></div>
          <div className="item item17"><GoogleCloud className="w-12 h-12 text-primary" /></div>
          <div className="item item18"><NodeJs className="w-12 h-12 text-primary" /></div>
          <div className="item item19"><Spring className="w-12 h-12 text-primary" /></div>
          <div className="item item20"><Docker className="w-12 h-12 text-primary" /></div>
          <div className="item item21"><AWS className="w-12 h-12 text-primary" /></div>
        </div>

        {/* Second list - scrolling right */}
        <div className="wrapper-reverse">
          <div className="item-reverse item-reverse1"><MySQL className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse2"><PostgreSQL className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse3"><Redis className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse4"><MongoDB className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse5"><Android className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse6"><Linux className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse7"><Ansible className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse8"><Kubernetes className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse9"><ClaudeAI className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse10"><ChatGPT className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse11"><GraphQL className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse12"><Jenkins className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse13"><Jest className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse14"><PyTorch className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse15"><NumPy className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse16"><Tensorflow className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse17"><Figma className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse18"><Go className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse19"><Java className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse20"><TypeScript className="w-12 h-12 text-primary" /></div>
          <div className="item-reverse item-reverse21"><Serverless className="w-12 h-12 text-primary" /></div>
        </div>
      </div>
    </section>
  );
}
