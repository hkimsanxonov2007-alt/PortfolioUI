function Main() {
  return (
    <div className="w-full min-h-auto md:h-99 bg-[#EDF7FA] flex flex-col justify-center items-center gap-4 py-5 md:py-0">
      {/* Title */}
      <div className="w-full max-w-220 px-3 md:px-0 flex justify-center md:justify-between items-center">
        <h1 className="text-[16px] md:text-[22px] text-[#21243D] font-normal">
          Recent posts
        </h1>

        <p className="hidden md:block text-[16px] text-[#00A8CC] font-normal cursor-pointer">
          View all
        </p>
      </div>

      {/* Cards */}
      <div className="w-full max-w-220 px-3 md:px-0 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-0">
        {/* Card 1 */}
        <div className="w-full md:w-104.5 min-h-45 md:h-75 bg-[#FFFFFF] rounded-sm flex flex-col gap-3 md:gap-5 py-3 px-3 md:px-10">
          <h1 className="text-[16px] md:text-[26px] text-[#21243D] font-bold leading-tight">
            Making a design system from scratch
          </h1>

          <div className="flex justify-start items-center gap-3 md:gap-5">
            <h1 className="text-[12px] md:text-[18px] text-[#21243D] font-normal">
              12 Feb 2020
            </h1>

            <div className="w-px bg-black h-4 md:h-5"></div>

            <h1 className="text-[12px] md:text-[18px] text-[#21243D] font-normal">
              Design, Pattern
            </h1>
          </div>

          <p className="text-[#21243D] text-[12px] md:text-[16px] font-normal leading-relaxed">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>
        </div>

        {/* Card 2 */}
        <div className="w-full md:w-104.5 min-h-45 md:h-75 bg-[#FFFFFF] rounded-sm flex flex-col gap-3 md:gap-5 py-3 px-3 md:px-10">
          <h1 className="text-[16px] md:text-[26px] text-[#21243D] font-bold leading-tight">
            Creating pixel perfect icons in Figma
          </h1>

          <div className="flex justify-start items-center gap-3 md:gap-5">
            <h1 className="text-[12px] md:text-[18px] text-[#21243D] font-normal">
              12 Feb 2020
            </h1>

            <div className="w-px bg-black h-4 md:h-5"></div>

            <h1 className="text-[12px] md:text-[18px] text-[#21243D] font-normal">
              Design, Icon Design
            </h1>
          </div>

          <p className="text-[#21243D] text-[12px] md:text-[16px] font-normal leading-relaxed">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Main;

// function Main() {
//   return (
//     <div className="w-full h-99 bg-[#EDF7FA] flex flex-col justify-center items-center gap-5">
//       <div className="w-220 h-auto flex justify-between items-center">
//         <h1 className="text-[22px] text-[#21243D] font-normal">Recent posts</h1>
//         <p className="text-[16px] text-[#00A8CC] font-normal">View all</p>
//       </div>
//       <div className="w-220 h-75 flex justify-between items-center">
//         <div className="w-104.5 h-full bg-[#FFFFFF] rounded-xl flex flex-col gap-5 py-3.5 px-10">
//           <h1 className="text-[26px] text-[#21243D] font-bold">
//             Making a design system from scratch
//           </h1>
//           <div className="flex justify-start items-center gap-5">
//             <h1 className="text-[18px] text-[#21243D] font-normal">
//               12 Feb 2020
//             </h1>
//             <div className="w-px bg-black h-5"></div>
//             <h1 className="text-[18px] text-[#21243D] font-normal">
//               Design, Pattern
//             </h1>
//           </div>
//           <p className="text-[#21243D] text-[16px] font-normal">
//             Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
//             sint. Velit officia consequat duis enim velit mollit. Exercitation
//             veniam consequat sunt nostrud amet.
//           </p>
//         </div>
//         <div className="w-104.5 h-full bg-[#FFFFFF] rounded-xl flex flex-col gap-5 py-3.5 px-10">
//           <h1 className="text-[26px] text-[#21243D] font-bold">
//             Creating pixel perfect icons in Figma
//           </h1>
//           <div className="flex justify-start items-center gap-5">
//             <h1 className="text-[18px] text-[#21243D] font-normal">
//               12 Feb 2020
//             </h1>
//             <div className="w-px bg-black h-5"></div>
//             <h1 className="text-[18px] text-[#21243D] font-normal">
//               Figma, Icon Design
//             </h1>
//           </div>
//           <p className="text-[#21243D] text-[16px] font-normal">
//             Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
//             sint. Velit officia consequat duis enim velit mollit. Exercitation
//             veniam consequat sunt nostrud amet.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Main;
