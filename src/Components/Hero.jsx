import profile from '../assets/profile.png'
import Navbar from './Navbar'
export default function Hero() {
    return <>
        <div className='bg-[#1d1d1d] px-5 pt-8 pb-13'>
            <Navbar />
            <div className="flex flex-col h-full  items-center gap-[7vw] sm:gap-3 pt-7 sm:flex-row sm:justify-around sm:w-full bg-[#1d1d1d] sm:p-5">
                <div className="sm:w-[60%] sm:p-5 pl-[9vw] w-full text-amber-50 font-extrabold ">
                    <p className='sm:text-[10vw]  text-[12vw] leading-tight'>Sandeep</p>
                    <p className='sm:text-[9vw] text-[11vw] leading-8 sm:leading-13 flex flex-col gap-[4vw] sm:gap-[3vw]  lg:gap-[4vw]'>Chagapuram <p className='text-[16px] text-[#a2b3bc] lg:text-[22px] md:text-[18px] lg:leading-8 font-mono leading-6'>Full Stack Developer with problem-solving skills and the ability to turn creative ideas into real-world solutions that add value.</p></p>
                </div>
                <div className="sm:w-1/4 w-[60%]">
                    <img src={profile} alt="Profile photo" />
                </div>
            </div>
        </div>


    </>
}