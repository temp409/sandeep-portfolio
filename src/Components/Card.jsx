export default function Card(){
    return <>
    <div className="hover:scale-[1.009] transition duration-200 flex flex-col bg-blue-100 rounded-[65px] mt-6 sm:rounded-[90px] w-[90%] pl-12 pr-9 sm:pl-19 sm:pr-15 py-11">
            <p className="font-extrabold text-[40px] leading-11">QueueBit</p>
            <a href="https://github.com/Sandeep-Chagapuram/queuebit.git" className="text-cyan-600 ">Click to visit GitHub repo</a>
            <p className="mt-2 flex gap-1.5 font-bold">Tech Stack: <p className="font-normal">MongoDB, Mongoose, React, Express, RazorpayAPI</p></p>
            <ul className="list-disc mt-1">
                <li>Developed a full-stack web app solving a real-world problem of crowd and order management at street food stalls with
interfaces for owners and customers.</li>
                <li>Implemented payments via Razorpay, built RESTful APIs and enabled order tracking using browser local Storage.</li>
                <li>Estimated to noticeably reduce average wait times while streamlining order and crowd management, ensuring fair service,
and improving stall owners' efficiency in handling multiple orders simultaneously.</li>
            </ul>
        </div>
    </>
}