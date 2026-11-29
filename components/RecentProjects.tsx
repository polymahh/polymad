import Link from "next/link";
import { projects } from "@/data";
import { FaArrowRight, FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";
import { Icons } from "./icons";

export const RecentProjects = () => (
    <section id="projects" className="py-20 flex flex-col items-center">
        <h1 className="heading">👷‍♂️🛠️ recent projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10 mt-10 w-full max-w-5xl">
            {projects.map((item) => (
                <article key={item.id} className="relative min-w-0 rounded-2xl border dark:border-white/20 bg-background bg-gradient-to-tr from-gradient-blue-300 to-gradient-blue-200 p-5 sm:p-7 flex flex-col gap-5">
                    {item.img ? (
                        <div className="relative aspect-video rounded-lg overflow-hidden">
                            <Image src={item.img} alt={`${item.title} preview`} fill sizes="(max-width: 768px) 90vw, 480px" className="object-cover object-top" />
                        </div>
                    ) : (
                        <div className="min-h-36 rounded-lg border border-white/10 bg-gradient-to-br from-slate-950 to-indigo-950 p-6 flex flex-col justify-between gap-6" aria-hidden="true">
                            <span className="text-xs uppercase tracking-widest text-purple">{item.status}</span>
                            <span className="text-2xl font-bold text-white">{item.title}</span>
                        </div>
                    )}
                    <div className="flex flex-col gap-4 flex-1">
                        <h2 className="font-bold text-xl lg:text-2xl">{item.title}</h2>
                        {item.status && <p className="text-xs uppercase tracking-wider text-purple">{item.status}</p>}
                        <p className="text-sm sm:text-base leading-relaxed text-slate-300">{item.des}</p>
                        {item.stackLabel && <p className="text-xs leading-relaxed text-slate-400">{item.stackLabel}</p>}
                        <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-3">
                            <div className="flex items-center gap-1" aria-label="Technologies">
                                {item.iconLists.map((icon) => {
                                    const Icon = Icons[icon as keyof typeof Icons];
                                    return Icon ? <span key={icon} title={icon} className="border border-white/20 rounded-full bg-black w-9 h-9 flex items-center justify-center"><Icon /></span> : null;
                                })}
                            </div>
                            {item.link ? (
                                <Link href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-purple rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                                    {item.linkLabel ?? "Live Site"}<span className="sr-only">: {item.title} (opens in a new tab)</span><FaLocationArrow aria-hidden="true" />
                                </Link>
                            ) : <span className="text-xs text-slate-400">No public demo</span>}
                        </div>
                    </div>
                </article>
            ))}
        </div>
        <Link href="https://github.com/polymahh?tab=repositories" target="_blank" rel="noopener noreferrer" className="z-10 flex items-center gap-3 text-purple">
            View public repositories<FaArrowRight aria-hidden="true" />
        </Link>
    </section>
);

export default RecentProjects;
