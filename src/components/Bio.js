import React from "react";

export default function Bio() {
    return (
        <div className=" py-3 px-3 my-3 rounded-md bg-yellow-100 shadow-md w-full h-auto">
            <div className="flex flex-row">
                <div className="h-3 w-3 mr-1 bg-red-300 rounded-full"></div>
                <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
            </div>
            <div>
            <p class="px-4 py-1 text-md text-gray-800 leading-relaxed font-sans text-2xl">
                I am a dedicated <span class="text-blue-800 font-extrabold text-4xl">Software Engineer</span> with a passion for building innovative solutions for the web. My expertise lies in <span class="text-blue-800 font-semibold text-4xl">Python</span>, <span class="text-blue-800 font-semibold text-4xl">PHP</span>, <span class="text-blue-800 font-semibold text-4xl">JavaScript</span>, and <span class="text-blue-800 font-semibold text-4xl">TypeScript</span>, along with strong proficiency in working with databases such as <span class="text-blue-800 font-semibold text-4xl">MySQL</span>, <span class="text-blue-800 font-semibold text-4xl">PostgreSQL</span>, and <span class="text-blue-800 font-semibold text-4xl">MongoDB</span>. I strive to deliver efficient and scalable backend solutions that meet the needs of modern web applications. With a keen eye for detail and a focus on best practices, I aim to create robust and maintainable code. Additionally, my experience with <span class="text-blue-800 font-semibold text-4xl">Tailwind CSS</span> allows me to craft responsive and visually appealing user interfaces. I am constantly expanding my skillset and staying up-to-date with the latest technologies to ensure the highest quality deliverables. I am excited to collaborate on projects and contribute my knowledge to create exceptional web experiences.
            </p>
            </div>
        </div>
    );
}