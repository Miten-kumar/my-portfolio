import React from "react";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import {
    IconCode,
    IconGitBranch,
    IconDatabase,
    IconBrandGraphql,
    IconBrandCss3,
    IconBrandNextjs,
    IconBrandNodejs,
    IconBrandRedux,
    IconServerBolt,
    IconBrandOpenai,
    IconCloudComputing,
    IconShieldLock,
    IconTestPipe,
    IconBrandTypescript,
    IconForms,
    IconApi,
    IconListDetails,
} from "@tabler/icons-react";
import Image from "next/image";
import html from "../../../public/html.png"
import css from "../../../public/css-logo.png"
import js from "../../../public/js.png"
import next from "../../../public/nextjs.png"
import react from "../../../public/react.png"
import node from "../../../public/node js.png"
import express from "../../../public/express.png"
import shadcn from "../../../public/shadcn.png"
import taiwind from "../../../public/taiwind.png"
import material from "../../../public/material_ui.png"
import acerternity from "../../../public/acerternity.png"
import graphQl from "../../../public/graphQl.png"
import sequelize from "../../../public/sequelize.png"
import mongodb from "../../../public/mongodb.png"
import postgress from "../../../public/postgress.png"
import git from "../../../public/git.png"
import github from "../../../public/github_contect.png"
import docker from "../../../public/docker.png"
import nestjs from "../../../public/Nest_js.png"
import typescript from "../../../public/typescript.png"
import postman from "../../../public/postman.png"
import chatgpt from "../../../public/chatgpt.jpeg"
import claudeCode from "../../../public/cluade.png"

export function SkillSetGridDemo() {
    return (
        <>
            <h2 className="text-center text-2xl tracking-[6px] text-white relative mb-5" id="Expertise">MY SKILLS </h2>
            <BentoGrid className="max-w-5xl mx-auto">


                {items.map((item, i) => (
                    <BentoGridItem
                        key={i}
                        title={item.title}
                        description={item.description}
                        header={item.header}
                        icon={item.icon}
                        className={item.wide ? "md:col-span-2" : ""}
                    />
                ))}
            </BentoGrid>
        </>
    );
}
const items = [
    {
        title: "Web Dev Trio",
        description: "The web is built on the powerful trio of HTML, CSS, and JavaScript.Together, they  transform plain text into dynamic and engaging websites.",
        header: (
            <div className="h-full w-full mx-auto flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <Image src={html} alt="HTML" className="delay-1000 lg:w-20 w-16 md:w-14" />
                    <p className="text-xs">HTML</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={css} alt="CSS" className="delay-100 lg:w-20 w-16 md:w-14" />
                    <p className="text-xs">CSS</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={js} alt="JavaScript" className="delay-300 lg:w-20 w-16 md:w-14" />
                    <p className="text-xs">JavaScript</p>
                </div>
            </div>

        ),
        icon: <IconCode className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Front-end Frameworks",
        description: "Next.js and React are powerful duo helps developers to create fast, scalable, and SEO-friendly web applications.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <Image src={next} alt="Next.js" className="delay-200 invert lg:w-16 w-16 md:w-14" />
                    <p className="text-xs">Next.js</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={react} alt="React" className="delay-100 lg:w-16 w-16 md:w-14 hover:animate-spin" />
                    <p className="text-xs">React</p>
                </div>
            </div>
        ),
        icon: <IconBrandNextjs className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "State Management & Forms",
        description: "Redux Toolkit for predictable, scalable state management and React Hook Form for fast, validated forms with minimal re-renders.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconBrandRedux className="delay-200 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#764ABC]" stroke={1.25} />
                    <p className="text-xs">Redux Toolkit</p>
                </div>
                <div className="text-center space-y-2">
                    <IconForms className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#EC5990]" stroke={1.25} />
                    <p className="text-xs">React Hook Form</p>
                </div>
            </div>
        ),
        icon: <IconBrandRedux className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Css (UI) Frameworks",
        description:
            "Tailwind CSS, Shadcn UI, Material UI, and Acertitude UI are offers pre-built components or utility classes for styling and functionality, allowing developers to focus on the unique features of their web application",
        header: (
            <div className="h-full md:w-full flex flex-row items-center lg:justify-around justify-between border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <Image src={taiwind} alt="Tailwind CSS" className="delay-100 lg:w-18 md:w-14 w-10" />
                    <p className="text-xs">Tailwind CSS</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={shadcn} alt="Shadow CSS" className="delay-200 lg:w-18 invert md:w-14 w-10" />
                    <p className="text-xs">Shadcn UI</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={material} alt="Material-UI" className="delay-300 lg:w-18 md:w-14 w-10" />
                    <p className="text-xs">Material UI</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={acerternity} alt="Acerternity" className="delay-300 lg:w-18 invert md:w-14 w-10" />
                    <p className="text-xs">Acerternity</p>
                </div>
            </div>

        ),
        icon: <IconBrandCss3 className="h-4 w-4 text-neutral-500 dark:text-white" />,
        wide: true,
    },
    {
        title: "Backend Frameworks",
        description: "Node.js unlocks the power of JavaScript for server-side development. Express.js acts as a powerful toolkit on top of Node.js..",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around rounded-xl border-b-2">
                <div className="text-center space-y-2">
                    <Image src={node} alt="Node.js" className="delay-1000 lg:w-16 w-16 md:w-14" />
                    <p className="text-xs">Node.js</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={express} alt="Express" className="delay-100 lg:w-16 invert w-16 md:w-14" />
                    <p className="text-xs">Express</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={nestjs} alt="nestjs" className="delay-300 lg:w-18 w-14 md:w-12" />
                    <p className="text-xs">Nest Js</p>
                </div>
            </div>

        ),
        icon: <IconBrandNodejs className="h-4 w-4 text-neutral-500 dark:text-white" />
        ,
    },
    {
        title: "APIs & Real-Time",
        description: "REST and GraphQL APIs for flexible data access, paired with Socket.IO for real-time features like live notifications and updates.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconApi className="delay-1000 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-portfolio-cyan" stroke={1.25} />
                    <p className="text-xs">REST APIs</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={graphQl} alt="GraphQL" className="delay-1000 lg:w-16 w-20 md:w-14 hover:animate-spin" />
                    <p className="text-xs">GraphQL</p>
                </div>
                <div className="text-center space-y-2">
                    <IconServerBolt className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-neutral-800 dark:text-white" stroke={1.25} />
                    <p className="text-xs">Socket.IO</p>
                </div>
            </div>

        ),
        icon: <IconBrandGraphql className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Database Technologies",
        description: "MongoDB, PostgreSQL, and Sequelize handle persistent storage, chosen based on data structure, each with their own strengths and trade-offs.",
        header: (<div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
            <div className="text-center space-y-2">
                <Image src={mongodb} alt="MongoDB" className="delay-1000 lg:w-16 w-20 md:w-20" />
                <p className="text-xs">MongoDB</p>
            </div>
            <div className="text-center space-y-2">
                <Image src={postgress} alt="PostgreSQL" className="delay-100 lg:w-16 w-20 md:w-14" />
                <p className="text-xs">PostgreSQL</p>
            </div>
            <div className="text-center space-y-2">
                <Image src={sequelize} alt="Sequelize" className="delay-100 lg:w-16 w-20 md:w-14" />
                <p className="text-xs">Sequelize</p>
            </div>
        </div>
        ),
        icon: <IconDatabase className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Caching & Queues",
        description: "Redis for caching and pub/sub messaging, and Bull queues for reliable background jobs and scheduled tasks at scale.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconServerBolt className="delay-1000 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#DC382D]" stroke={1.25} />
                    <p className="text-xs">Redis</p>
                </div>
                <div className="text-center space-y-2">
                    <IconListDetails className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#D33833]" stroke={1.25} />
                    <p className="text-xs">Bull Queues</p>
                </div>
            </div>
        ),
        icon: <IconServerBolt className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "AI Engineering",
        description: "Production AI features on OpenAI's API and Claude Code — structured JSON outputs, PII-safe prompt design, and AI-assisted development.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <Image src={chatgpt} alt="OpenAI API" className="delay-200 mx-auto rounded-xl lg:w-16 w-14 md:w-14" />
                    <p className="text-xs">OpenAI API</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={claudeCode} alt="Claude Code" className="delay-100 mx-auto rounded-xl lg:w-16 w-14 md:w-14" />
                    <p className="text-xs">Claude Code</p>
                </div>
            </div>
        ),
        icon: <IconBrandOpenai className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Devops Essential Tools",
        description: "Git and GitHub for version control, Docker for seamless containerized deployment across environments.",
        header: (

            <div className="h-full w-full flex flex-row items-center justify-around rounded-xl border-b-2">
                <div className="text-center space-y-2">
                    <Image src={git} alt="Git" className="delay-1000 lg:w-16 w-16 md:w-14" />
                    <p className="text-xs">Git</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={github} alt="GitHub" className="delay-100 lg:w-14 w-16 md:w-12" />
                    <p className="text-xs">GitHub</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={docker} alt="Docker" className="delay-300 lg:w-18 w-20 md:w-14" />
                    <p className="text-xs">Docker</p>
                </div>
            </div>
        ),
        icon: <IconGitBranch className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Cloud & CI/CD",
        description: "GCP (Cloud Run, Pub/Sub, Cloud Tasks) and AWS (EC2, S3, Lambda) for cloud infrastructure, with GitHub Actions driving CI/CD delivery.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconCloudComputing className="delay-1000 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#4285F4]" stroke={1.25} />
                    <p className="text-xs">Google Cloud</p>
                </div>
                <div className="text-center space-y-2">
                    <IconCloudComputing className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#FF9900]" stroke={1.25} />
                    <p className="text-xs">AWS</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={github} alt="GitHub Actions" className="delay-300 lg:w-14 w-16 md:w-12" />
                    <p className="text-xs">GitHub Actions</p>
                </div>
            </div>
        ),
        icon: <IconCloudComputing className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Security & Auth",
        description: "Auth0 and JWT for authentication, with multi-tenant data isolation patterns to keep client data safely separated.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconShieldLock className="delay-200 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#EB5424]" stroke={1.25} />
                    <p className="text-xs">Auth0</p>
                </div>
                <div className="text-center space-y-2">
                    <IconShieldLock className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-portfolio-cyan" stroke={1.25} />
                    <p className="text-xs">JWT</p>
                </div>
            </div>
        ),
        icon: <IconShieldLock className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Testing & Quality",
        description: "Jest and Supertest for unit and API testing, with SonarQube enforcing code quality on every pull request.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <IconTestPipe className="delay-1000 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#C21325]" stroke={1.25} />
                    <p className="text-xs">Jest</p>
                </div>
                <div className="text-center space-y-2">
                    <IconTestPipe className="delay-100 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#2E7D32]" stroke={1.25} />
                    <p className="text-xs">Supertest</p>
                </div>
                <div className="text-center space-y-2">
                    <IconShieldLock className="delay-300 mx-auto lg:w-16 lg:h-16 w-14 h-14 text-[#4E9BCD]" stroke={1.25} />
                    <p className="text-xs">SonarQube</p>
                </div>
            </div>
        ),
        icon: <IconTestPipe className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
        title: "Core Tooling",
        description: "TypeScript brings type safety to JavaScript projects, while Postman streamlines API design, testing, and documentation.",
        header: (
            <div className="h-full w-full flex flex-row items-center justify-around border-b-2 rounded-xl">
                <div className="text-center space-y-2">
                    <Image src={typescript} alt="TypeScript" className="delay-200 lg:w-16 w-16 md:w-14" />
                    <p className="text-xs">TypeScript</p>
                </div>
                <div className="text-center space-y-2">
                    <Image src={postman} alt="Postman" className="lg:w-16 w-16 md:w-14 hover:rotate-[55deg] transition-all duration-500 delay-150" />
                    <p className="text-xs">Postman</p>
                </div>
            </div>

        ),
        icon: <IconBrandTypescript className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
];
