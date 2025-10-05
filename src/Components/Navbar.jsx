export default function Navbar(){
    return <>
    <div className="flex justify-center  h-fit  rounded-full">
        <ul className="list-none h-[95%] px-3 py-2 flex rounded-full gap-3 font-bold text-amber-100 w-fit bg-[#ffffff36]">
            <a href="#about"><li className="nav-li">About</li></a>
            <a href="#projects"><li className="nav-li">Projects</li></a>
            <a href="#skills"><li className="nav-li">Skills</li></a>
            <a href="#certifications"><li className="nav-li">Certification</li></a>
        </ul>
    </div>
    </>
}