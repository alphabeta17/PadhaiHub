import { useState  } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import googleLogo from "/Images/googleImage.svg";
// import googleGradient from "/Images/googleGradient.jpg"
import githubLogo from "/Images/githubLogo.png";
import AuthVideo from "../../components/Auth/AuthVideo.jsx";
import horizontalprimary1200 from "../../assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png";
function Signup() {

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [isOtpStep, setIsOtpStep] = useState(false);
    const [isVerified, setIsVerified]=useState(false);


    // Triggered when clicking "Verify" inside the email box
    const handleSendOtp = () => {
      if (!email.trim()) return;
      console.log("Dummy Backend: Sending OTP to", email);
      setIsOtpStep(true);
    };

    // Triggered when pressing Enter in the OTP box
    const handleOtpKeyDown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault(); // Prevents full form submission
        if (!otp.trim()) return;

        console.log("Dummy Backend: Processing OTP ->", otp);
        // Simulating backend success:
        setIsVerified(true);
        setIsOtpStep(false); // Slides back to email with "Verified" badge
      }
    };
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
                    <Link
                        to="/login"
                        className="px-3 bg-[#ed4015]/70 max-w-fit rounded-3xl text-white hover:bg-[#ed4015] transition-all hover:-translate-y-0.5 active:translate-y-0.5 hover:shadow-md"
                    >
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
                        <label
                            htmlFor="fullName"
                            className="text-black font-sans"
                        >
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

                    <div className="relative w-full overflow-hidden py-0.5">
                        <div className="flex w-full">
                            {/*Panel 1*/}
                            <div
                                className={
                                    'w-full shrink-0 flex flex-col transition-transform duration-500 ease-in-out ${isOtpStep ? "-translate-x-full" : "translate-x-0"}'
                                }
                            >
                                <label
                                    htmlFor="email"
                                    className="text-black font-sans"
                                >
                                    E-mail
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        id='email'
                                        type="email"
                                        value={email}
                                        disabled={isVerified}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your Email"
                                        className='w-full bg-white h-11 rounded-2xl pl-3 pr-24 outline-none focus:ring-[#ed4015] border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic placeholder:font-light disabled:bg-gray-100 disabled:text-gray-500' />
                                    {!isVerified ? (
                                        <button type='button'
                                            onClick={handleSendOtp}
                                            className='absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#ed4015] text-white text-xs font-semibold px-3.5 py-1.5 py-rounded-xl hover:bg-[#d6360e] active:scale-95 transition-all cursor-pointer rounded-2xl'>Verify</button>
                                    ) : (
                                            <span classname='className= absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-green-600 text-xs font-semibold'>
                                                <CheckCircle2 className='h-4 w-4' />
                                               Verified
                                            </span>
                                    )}
                                </div>
                            </div>

                            {/* PANEL 2: OTP INPUT (SLIDES IN FROM RIGHT) */}
                                          <div
                                            className={`w-full shrink-0 flex flex-col transition-transform duration-500 ease-in-out ${
                                              isOtpStep ? "-translate-x-full" : "translate-x-0"
                                            }`}
                                          >
                                            <div className="flex justify-between items-center">
                                              <label htmlFor="otp" className="text-black font-sans">
                                                Enter OTP
                                              </label>
                                              <button
                                                type="button"
                                                onClick={() => setIsOtpStep(false)}
                                                className="text-xs text-[#ED4015] hover:underline"
                                              >
                                                Change email
                                              </button>
                                            </div>
                                            <input
                                              id="otp"
                                              type="text"
                                              maxLength={6}
                                              value={otp}
                                              onChange={(e) => setOtp(e.target.value)}
                                              onKeyDown={handleOtpKeyDown}
                                              placeholder="Enter OTP & press Enter"
                                              className="w-full bg-white h-11 rounded-2xl px-3 outline-none focus:ring-1 focus:ring-[#ED4015] border border-transparent transition-all duration-200 placeholder:text-[#777064] placeholder:italic placeholder:font-light tracking-widest"
                                            />
                                          </div>

                        </div>
                    </div>

                    <div className="flex flex-col">
                        <label
                            htmlFor="password"
                            className="text-black font-sans"
                        >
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
                        <label
                            htmlFor="reenterpassword"
                            className="text-black font-sans"
                        >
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
                                ></img>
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
