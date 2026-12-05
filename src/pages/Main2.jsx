import { useState } from "react";

function Main2() {
  const [active, setActive] = useState(0);

  const works = [
    {
      image: "2.png",
      title: "Designing Dashboards",
      year: "2020",
      category: "Dashboard",
      description:
        "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
    {
      image: "3.png",
      title: "Vibrant Portraits of 2020",
      year: "2018",
      category: "Illustration",
      description:
        "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
    {
      image: "4.png",
      title: "36 Days of Malayalam type",
      year: "2018",
      category: "Typography",
      description:
        "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
  ];

  function nextSlide() {
    setActive((prev) => (prev + 1) % works.length);
  }

  function prevSlide() {
    setActive((prev) => (prev - 1 + works.length) % works.length);
  }

  const current = works[active];

  return (
    <div className="w-full bg-white py-8 px-5 flex flex-col gap-6">
      <h1 className="w-full max-w-220 mx-auto text-[18px] md:text-[22px] font-normal text-[#21243D]">
        Featured works
      </h1>

      <div className="w-full max-w-220 mx-auto">
        <div className="w-full flex flex-col md:flex-row gap-5 md:gap-8 border-b border-[#E0E0E0] pb-6">
          {/* Image va strelkalar */}
          <div className="w-full md:w-[30%] relative group">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-47.5 md:h-45 rounded-lg object-cover"
            />

            {/* Oldingi rasm */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/70 text-white w-10 h-10 rounded-full flex justify-center items-center text-2xl opacity-100 md:opacity-0 md:group-hover:opacity-100 transition cursor-pointer"
            >
              ‹
            </button>

            {/* Keyingi rasm */}
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/70 text-white w-10 h-10 rounded-full flex justify-center items-center text-2xl opacity-100 md:opacity-0 md:group-hover:opacity-100 transition cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* Ma'lumotlar */}
          <div className="w-full md:w-[70%] flex flex-col gap-4">
            <h1 className="text-[22px] md:text-[30px] text-[#21243D] font-bold">
              {current.title}
            </h1>

            <div className="flex items-center gap-5">
              <div className="w-15.5 rounded-2xl h-6 bg-[#142850] flex justify-center items-center text-white text-[16px] font-black">
                {current.year}
              </div>

              <h2 className="text-[16px] md:text-[20px] font-normal text-[#8695A4]">
                {current.category}
              </h2>
            </div>

            <p className="text-[14px] md:text-[16px] text-[#21243D] font-normal leading-relaxed">
              {current.description}
            </p>
          </div>
        </div>

        {/* Slider nuqtalari */}
        <div className="flex justify-center items-center gap-3 mt-5">
          {works.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setActive(index)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                active === index ? "bg-[#FF6464] scale-125" : "bg-[#8695A4]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Main2;

// function Main2() {
//   return (
//     <div className="w-full h-auto bg-[#FFFFFF] p-5 flex flex-col gap-5">
//       <h1 className="w-220 text-[22px] font-normal text-[#21243D] m-auto">
//         Featured works
//       </h1>
//       <div className="w-225 h-auto m-auto">
//         <div className="w-full h-55 border-b border-[#E0E0E0] flex">
//           <div className="w-[30%] h-full flex justify-center items-center">
//             <img src="2.png" alt="" />
//           </div>
//           <div className="w-[70%] h-full flex flex-col gap-5 px-5">
//             <h1 className="text-[30px] text-[#21243D] font-bold">
//               Designing Dashboards
//             </h1>
//             <div className="flex justify-start items-center gap-5">
//               <div className="w-15.5 rounded-2xl h-6 bg-[#142850] flex justify-center items-center text-white text-[18px] font-black">
//                 2020
//               </div>
//               <h1 className="text-[20px] font-normal text-[#8695A4]">
//                 Dashboard
//               </h1>
//             </div>
//             <p className="text-[16px] text-[#21243D] font-normal">
//               Amet minim mollit non deserunt ullamco est sit aliqua dolor do
//               amet sint. Velit officia consequat duis enim velit mollit.
//               Exercitation veniam consequat sunt nostrud amet.
//             </p>
//           </div>
//         </div>
//         <div className="w-full h-55 border-b border-[#E0E0E0] flex">
//           <div className="w-[30%] h-full flex justify-center items-center">
//             <img src="3.png" alt="" />
//           </div>
//           <div className="w-[70%] h-full flex flex-col gap-5 px-5">
//             <h1 className="text-[30px] text-[#21243D] font-bold">
//               Vibrant Portraits of 2020
//             </h1>
//             <div className="flex justify-start items-center gap-5">
//               <div className="w-15.5 rounded-2xl h-6 bg-[#142850] flex justify-center items-center text-white text-[18px] font-black">
//                 2018
//               </div>
//               <h1 className="text-[20px] font-normal text-[#8695A4]">
//                 Illustration
//               </h1>
//             </div>
//             <p className="text-[16px] text-[#21243D] font-normal">
//               Amet minim mollit non deserunt ullamco est sit aliqua dolor do
//               amet sint. Velit officia consequat duis enim velit mollit.
//               Exercitation veniam consequat sunt nostrud amet.
//             </p>
//           </div>
//         </div>
//         <div className="w-full h-55 border-b border-[#E0E0E0] flex">
//           <div className="w-[30%] h-full flex justify-center items-center">
//             <img src="4.png" alt="" />
//           </div>
//           <div className="w-[70%] h-full flex flex-col gap-5 px-5">
//             <h1 className="text-[30px] text-[#21243D] font-bold">
//               36 Days of Malayalam type
//             </h1>
//             <div className="flex justify-start items-center gap-5">
//               <div className="w-15.5 rounded-2xl h-6 bg-[#142850] flex justify-center items-center text-white text-[18px] font-black">
//                 2018
//               </div>
//               <h1 className="text-[20px] font-normal text-[#8695A4]">
//                 Typography
//               </h1>
//             </div>
//             <p className="text-[16px] text-[#21243D] font-normal">
//               Amet minim mollit non deserunt ullamco est sit aliqua dolor do
//               amet sint. Velit officia consequat duis enim velit mollit.
//               Exercitation veniam consequat sunt nostrud amet.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Main2;
