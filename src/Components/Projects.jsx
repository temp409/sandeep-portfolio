import { useState } from "react"
import Card from "./Card"
export default function Projects(){
    const [isClicked, setIsClicked]=useState(false)
    const [text,setText]=useState('Show more')
    function handleClick(){
        setIsClicked(!isClicked)
        setText(!isClicked?'Show Less':'Show more')

    }
    return <>
    <div id="projects" className={` ${!isClicked&&'max-h-[550px]'} overflow-ellipsis overflow-clip flex flex-col items-center py-5 px-2  m-auto bg-[#6b6a6a00]`}>
        <p className=" text-5xl text-center font-extrabold font-serif text-[#ffff]">Projects</p>
        
        <div className="project_cell">
            <p className="font-extrabold text-[40px] leading-11">QueueBit</p>
            <a target="_blank" href="https://github.com/Sandeep-Chagapuram/queuebit.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">MongoDB, Mongoose, React, Express.js, RazorpayAPI, TailwindCSS</p></p>
            <ul className="list-disc mt-1">
                <li>Developed a full-stack web app solving a real-world problem of crowd and order management at street food stalls with
interfaces for owners and customers.</li>
                <li>Implemented payments via Razorpay, built RESTful APIs and enabled order tracking using browser local Storage.</li>
                <li>Estimated to noticeably reduce average wait times while streamlining order and crowd management, ensuring fair service,
and improving stall owners' efficiency in handling multiple orders simultaneously.</li>
            </ul>
        </div>

        <div className="project_cell">
            <p className="font-extrabold text-[40px] leading-11">Lernify LMS</p>
            <a target="_blank" href="https://github.com/Sandeep-Chagapuram/Lernify-LMS.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">MongoDB, Mongoose, TailwindCSS, React, Express.js</p></p>
            <ul className="list-disc mt-1">
                <li>Built a role-based Learning Management System enabling instructors to manage courses and learners to enroll.</li>
                <li>Designed RESTful APIs for authentication, course management, enrollment, and user retrieval with clean UI/UX.</li>
                <li>Provided a simple course delivery system with an easy-to-use interface, ensuring efficient learning and smooth experience
for both instructors and students.</li>
            </ul>
        </div>

        <div className="project_cell">
            <p className="font-extrabold text-[40px] leading-11">Manage pro</p>
            <a target="_blank" href="https://github.com/Sandeep-Chagapuram/MANAGE-PRO.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">HTML, TailwindCSS, JavaScript, MongoDB, Mongoose, Express.js</p></p>
            <ul className="list-disc mt-1">
                <li>Created a responsive task management app with complete CRUD functionality and task status tracking.</li>
                <li>Implemented RESTful APIs and maintained data integrity through schema validation and unique task titles.</li>
                <li>Improved task organization and tracking, making it easier for users to manage workloads effectively.</li>
            </ul>
        </div>

        <div className="project_cell">
            <p className="font-extrabold text-[40px] leading-11">Flow List</p>
            <a target="_blank" href="https://github.com/Sandeep-Chagapuram/FLOW-LIST.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">React, TailwindCSS</p></p>
            <ul className="list-disc mt-1">
                <li>Built a productivity app using React Hooks, enabling users to add and manage activities, efficiently.</li>
                <li>Designed a clean interface with Tailwind CSS for a smooth, device-friendly experience.</li>
                <li>Implemented in-browser data persistence to retain data after page reloads or tab closure</li>
            </ul>
        </div>

        <div className="project_cell">
            <p className="font-extrabold text-[40px] leading-11">Sound Wave</p>
            <a target="_blank" href="https://github.com/Sandeep-Chagapuram/Sound-Wave.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">HTML, CSS, JavaScript</p></p>
            <ul className="list-disc mt-1">
                <li>Developed a msic streaming website enabling users to play songs.</li>
                <li>It has simple and interactive UI</li>
                <li>Hosted the website on WebHostMost for public access</li>
            </ul>
        </div>

    </div>
    <div className="w-[170px] flex justify-center items-center m-auto py-2 text-[20px] hover:cursor-pointer hover:scale-105 hover:text-amber-100 text-amber-50 my-4 font-semibold rounded-4xl bg-[#dcccb693]" onClick={handleClick}>{text}</div>
    </>
}