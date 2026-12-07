function Footer() {
  return (
    <div className="w-full h-45.5 gap-5 flex flex-col justify-center items-center">
      <div className="w-62 h-10 flex justify-between items-center">
        <div className="w-10 h-10 text-[#21243D] text-4xl flex justify-center items-center cursor-pointer">
          <i className="fa-brands fa-square-facebook"></i>
        </div>
        <div className="w-10 h-10 text-[#21243D] text-4xl flex justify-center items-center cursor-pointer">
          <i className="fa-brands fa-instagram"></i>
        </div>
        <div className="w-10 h-10 text-[#21243D] text-4xl flex justify-center items-center cursor-pointer">
          <i className="fa-brands fa-twitter"></i>
        </div>
        <div className="w-10 h-10 text-[#21243D] text-4xl flex justify-center items-center cursor-pointer">
          <i className="fa-brands fa-linkedin"></i>
        </div>
      </div>
      <h1 className="text-[#21243D] text-[14px] font-medium">
        Copyright ©2020 All rights reserved
      </h1>
    </div>
  );
}
export default Footer;
