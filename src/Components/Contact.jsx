import { useState } from "react"

export default function Contact() {
    const [isClicked, setIsClicked] = useState(false)
    function handleClick() {
        setIsClicked(!isClicked)
    }
    return <>
        <div className=" h-12 pb-20 flex justify-center items-center">
            <div className=" text-center py-2 px-4 hover:cursor-pointer hover:scale-110 hover:shadow-[0_0_27px_13px] hover:shadow-blue-400 transition duration-500
         bg-amber-50 text-black font-semibold text-2xl rounded-full" onClick={handleClick}>Contact me</div>
        </div>
        <div className={`${isClicked ? "fixed top-0 h-[100vh] w-full bg-[#5656568b] flex justify-center items-center" : "hidden"}`}>
            <div className="h-[600px] sm:h-[450px] overflow-auto mx-5 min-w-[87%] md:min-w-[600px] bg-black flex rounded-4xl flex-col">
                <div onClick={handleClick} className="hover:cursor-pointer hover:shadow-[0_0_27px_6px] hover:shadow-amber-200 relative top-4 left-5 rounded-[50%] h-[45px] w-[45px] text-3xl p-2.5 font-extrabold text-amber-50 bg-black flex justify-center items-center">x</div>
                <div className="px-10 flex flex-col gap-4 mt-13">
                    <p className="text-2xl font-extrabold text-amber-100 flex flex-col gap-1 sm:flex-row sm:gap-2.5 sm:justify-start sm:items-center">Name: <p className="text-2xl font-normal text-amber-50 select-all">Sandeep Chagapuram</p></p>
                    <p className="text-2xl font-extrabold text-amber-100 flex flex-col gap-1 sm:flex-row sm:gap-2.5 sm:justify-start sm:items-center">Phone no.: <p className="text-2xl font-normal text-amber-50 select-all">+91 8712072007</p></p>
                    <p className="text-2xl font-extrabold text-amber-100 flex flex-col gap-1 sm:flex-row sm:gap-2.5 sm:justify-start sm:items-center">Email: <p className="text-2xl font-normal text-amber-50 select-all">chagapuramsandeep@gmail.com</p></p>
                    <p className="text-2xl font-extrabold text-amber-100 flex flex-col gap-1 sm:flex-row sm:gap-2.5 sm:justify-start sm:items-center">Linkedin: <p className="text-2xl font-normal text-amber-50 select-all"><a target="_blank" href="https://www.linkedin.com/in/sandeep-chagapuram/">https://www.linkedin.com/in/sandeep-chagapuram/</a></p></p>

                </div>
                <p className="text-2xl text-center pt-11 sm:pt-15 font-medium text-blue-200">Let's work together!</p>

            </div>
        </div>
    </>
}