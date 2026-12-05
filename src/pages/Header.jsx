import Navbar from "../companents/Navbar";

function Header() {
  return (
    <div className="w-full min-h-screen bg-[#FFFFFF] md:h-screen">
      <Navbar />

      <div className="w-full min-h-[90vh] flex flex-col-reverse md:flex-row">
        {/* Text qismi */}
        <div className="w-full md:w-[60%] flex flex-col px-5 md:px-30 items-center md:items-start gap-5 justify-center text-center md:text-left py-8 md:py-0">
          <h1 className="w-full max-w-105 md:w-105 text-[28px] md:text-[44px] leading-tight text-[#21243D] font-bold">
            Hi, I am John, Creative Technologist
          </h1>

          <p className="w-full max-w-125 md:w-124 text-[#21243D] text-[14px] md:text-[16px] font-normal leading-relaxed">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>

          <button className="w-52 h-12 bg-[#FF6464] rounded-lg text-[#FFFFFF] text-[16px] md:text-[20px] font-medium cursor-pointer">
            Download Resume
          </button>
        </div>

        {/* Image qismi */}
        <div className="w-full md:w-[40%] flex justify-center items-center pt-5 md:pt-0">
          <img
            src="1.png"
            alt="John"
            className="w-37.5 h-37.5 md:w-60.75 md:h-60.475 rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Header;

// import Navbar from "../companents/Navbar";

// function Header() {
//   return (
//     <div className="w-full h-screen bg-[#FFFFFF]">
//       <Navbar />
//       <div className="w-full h-[90vh] flex">
//         <div className="w-[60%] h-full flex flex-col px-30 items-start gap-5 justify-center">
//           <h1 className="w-105 text-[44px] text-[#21243D] font-bold">
//             Hi, I am John, Creative Technologist
//           </h1>
//           <p className="w-124 text-[#21243D] text-[16px] font-normal">
//             Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
//             sint. Velit officia consequat duis enim velit mollit. Exercitation
//             veniam consequat sunt nostrud amet.
//           </p>
//           <button className="w-52 h-12 bg-[#FF6464] rounded-lg text-[#FFFFFF] text-[20px] font-medium cursor-pointer">
//             Download Resume
//           </button>
//         </div>
//         <div className="w-[40%] h-full flex justify-start items-center">
//           <img src="1.png" alt="" />
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Header;
