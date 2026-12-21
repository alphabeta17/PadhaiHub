import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import googleLogo from "/Images/googleImage.svg";
// import googleGradient from "/Images/googleGradient.jpg"
import githubLogo from "/Images/githubLogo.png";
import AuthVideo from "./AuthVideo.jsx";
import horizontalprimary1200 from "../../assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png";
function Signup() {
  return (
    <>
      <AuthVideo />
      <section
        className=" relative flex w-full sm:w-1/2 bg-[#fff8e8]/70 min-h-screen px-6 sm:px-12  justify-center
        "
      >
        <div className="absolute left-1/2 sm:left-40 top-10 -translate-x-1/2">
          <img
            src={horizontalprimary1200}
            alt="Logo"
            className="h-10  w-auto"
          />
        </div>
        <form className="flex flex-col w-full max-w-md mt-30 md:mt-45 gap-5">

          <Link to='/login'
            className='px-3 bg-[#ed4015]/70 max-w-fit rounded-3xl text-white hover:bg-[#ed4015] transition-all hover:-translate-y-0.5 active:translate-y-0.5 hover:shadow-md'>
            <span className="flex flex-row">
              <ArrowLeft className="h-6 w-4" />
              Back to Login
            </span>
          </Link>
          <div>
            <h1 className="text-2xl text-[#ed4015] font-bold font-sans ">
              Create Your Account!
            </h1>
            <p className="text-gray-600 text-[13px]">
              Join thousands of learners on PadhaiHub!
            </p>
          </div>
          <div className="flex flex-col ">
            <label htmlFor="fullName" className="text-black font-sans">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              className="w-full bg-white h-11
              rounded-2xl px-2 outline-none focus:ring-1 focus:ring-[#ED4015]  border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic
              placeholder:font-light"
            ></input>
          </div>
          <div className="flex flex-col ">
            <label htmlFor="email" className="text-black font-sans">
              E-mail
            </label>
            <input
              id="email"
              type="text"
              placeholder="Enter your E-mail"
              className="w-full bg-white h-11
              rounded-2xl px-2 outline-none focus:ring-1 focus:ring-[#ED4015]  border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic
              placeholder:font-light"
            ></input>
          </div>
          <div className="flex flex-col">
            <label htmlFor="password" className="text-black font-sans">
              Create a Password
            </label>
            <input
              id="password"
              type="text"
              placeholder="Enter a Password"
              className="w-full bg-white h-11
              rounded-2xl px-2 outline-none focus:ring-1 focus:ring-[#ED4015]  border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic
              placeholder:font-light"
            ></input>
          </div>
          <div className="flex flex-col">
            <label htmlFor="reenterpassword" className="text-black font-sans">
              Confirm password
            </label>
            <input
              id="reenterpassword"
              type="text"
              placeholder="Re-enter your password"
              className="w-full bg-white h-11
              rounded-2xl px-2 outline-none focus:ring-1 focus:ring-[#ED4015]  border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic
              placeholder:font-light"
            ></input>

            <button
              type="button"
              className="h-10 relative group flex w-full  items-center justify-center text-2xl bg-[#ED4015] rounded-2xl px-5 text-[#FFF8E8] overflow-hidden mt-5
              "
            >
              <span className="absolute flex items-center justify-center inset-0 w-full text-center transition-transform duration-500 group-hover:-translate-x-full">
                SignUp
              </span>
              <span className="absolute flex inset-0 text-center text-base sm:text-lg md:text-xl gap-2 items-center justify-center translate-x-full group-hover:translate-x-0 md:group-hover:-translate-x-2 transition-transform duration-500">
                Continue your Journey!
                <ArrowRight className="h-6 w-6 shrink-0" />
              </span>
            </button>
            <div className="my-2 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#777064]/30" />
              <span className="text-sm font-medium text-[#777064]">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-[#777064]/30" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 pb-5">
            <button
              type="button"
              className="flex h-11 items-center justify-center rounded-2xl border border-[#777064]/25 bg-white text-base font-medium text-[#191919] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#ED4015]/50 hover:shadow-md active:translate-y-0 relative overflow-hidden opacity-60 hover:opacity-100"
            >
              <span>
                <img
                  src={googleLogo}
                  className="h-6 object-contain relative "
                >
                </img>
              </span>
            </button>

            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#777064]/25 bg-white px-4 text-base font-medium text-[#191919] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#ED4015]/50 hover:shadow-md active:translate-y-0 overflow-hidden opacity-50 hover:opacity-100"
            >
              <span>
                <img
                  src={githubLogo}
                  className="h-12 object-contain relative "
                ></img>
              </span>
            </button>
          </div>
        </form>

        {/* <Link to="/login"
            className='hover:text-2xl flex w-1/2  max-w-md  mt-50 items-center justify-center self-center transition-all'>
            Login
          </Link>*/}
      </section>
    </>
  );
}

export default Signup;
