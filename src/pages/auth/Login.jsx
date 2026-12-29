import horizontalprimary1200 from "../../assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png";
import { ArrowRight } from "lucide-react";
import googleLogo from "/Images/googleImage.svg";
// import googleGradient from "/Images/googleGradient.jpg"
import githubLogo from "/Images/githubLogo.png";
import { Link, useNavigate } from "react-router-dom";
import AuthVideo from "../../components/Auth/AuthVideo.jsx";
import { useState } from "react";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Need to update later
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "admin" && password === "admin") {
            navigate("/dashboard");
        } else {
            alert("Incorrect Password");
        }
    };


    return (
        <>
            <AuthVideo />

            <section className="relative min-h-screen w-full sm:w-1/2 flex justify-center bg-[#FFF8E8] px-6 sm:px-12 md:text-sm ">
                <div className="absolute left-1/2 sm:left-40 top-20 -translate-x-1/2 ">
                    <img
                        src={horizontalprimary1200}
                        alt="PadhaiHub Logo"
                        className="h-10 2xl:h-35 2xl:p-10 w-auto "
                    />
                </div>

                <form onSubmit={handleLogin} className="flex w-full max-w-md flex-col  mt-45 2xl:mt-70">
                    <h1 className="text-3xl font-bold text-[#ED4015]  font-sans">
                        Welcome Back!
                    </h1>
                    <div className="flex w-full flex-col text-left gap-1">
                        <label htmlFor="username" className="text-black  pt-8">
                            E-mail or Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e)=>setUsername(e.target.value)}
                            placeholder="Enter your E-mail or Username"
                            className="h-11 w-full rounded-lg border border-transparent  bg-white px-3 text-[#191919] placeholder:text-[#777064] placeholder:italic
              placeholder:font-light outline-none focus:border-[#ED4015] focus:ring-2 focus:ring-[#ED4015]/20
              transition-colors duration-200"
                        />
                    </div>

                    <div className="flex w-full flex-col   text-left pt-8  gap-1">
                        <label htmlFor="password" className="text-black ">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            placeholder="Enter your Password"
                            className="h-11 w-full rounded-lg border border-transparent px-3 outline-none bg-white focus:border-[#ED4015] placeholder:text-[#777064] placeholder:italic
              placeholder:font-light text-[#191919]
              focus:ring-2
              focus:ring-[#ED4015]/20
              transition-colors duration-200"
                        />
                    </div>
                    <div className="form-meta-row flex w-full flex-row justify-between items-center pb-3 text-[12px]">
                        <div className="remember-row">
                            <input
                                type="checkbox"
                                id="remember"
                                name="remember"
                                className="mr-2 accent-amber-700"
                            />
                            <label htmlFor="remember">Remember me</label>
                        </div>
                        <div className="flex flex-col  font-bold text-right">
                            <button
                                type="button"
                                className="text-[#e66c4e] hover:-translate-y-0.5 hover:text-[#f14b21]
                transition-all
                active:translate-y-[-0.5]
                reduce:hover:transform-none
                hover:border: p-1
                hover:shadow-md rounded-xl"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="h-10 relative group flex w-full  items-center justify-center text-2xl bg-[#ED4015] rounded-2xl px-5 text-[#FFF8E8] overflow-hidden
            "
                    >
                        <span className="absolute flex items-center justify-center inset-0 w-full text-center transition-transform duration-500 group-hover:-translate-x-full">
                            Login
                        </span>
                        <span className="absolute flex inset-0 text-center text-base sm:text-lg md:text-xl gap-2 items-center justify-center translate-x-full group-hover:translate-x-0 md:group-hover:-translate-x-2 transition-transform duration-500">
                            Continue your Journey!
                            <ArrowRight className="h-6 w-6 shrink-0" />
                        </span>
                    </button>
                    <div className="my-6 flex items-center gap-3">
                        <div className="h-px flex-1 bg-[#777064]/30" />
                        <span className="text-sm font-medium text-[#777064]">
                            Or continue with
                        </span>
                        <div className="h-px flex-1 bg-[#777064]/30" />
                    </div>

                    <div className="grid grid-cols-2 gap-5 pb-5">
                        <button
                            type="button"
                            className="flex h-11 items-center justify-center rounded-2xl border border-[#777064]/25 bg-white text-base font-medium text-[#191919] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#ED4015]/50 hover:shadow-md active:translate-y-0 relative overflow-hidden opacity-60 hover:opacity-100"
                        >
                            <span>
                                {/* <img src={googleGradient} className=' absolute
                 w-full h-full object-cover scale-120 inset-0 opacity-30'></img>*/}

                                <img
                                    src={googleLogo}
                                    className="h-8 object-contain relative "
                                ></img>
                            </span>
                        </button>

                        <button
                            type="button"
                            className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#777064]/25 bg-white px-4 text-base font-medium text-[#191919] shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#ED4015]/50 hover:shadow-md active:translate-y-0 overflow-hidden opacity-70 hover:opacity-100"
                        >
                            <span>
                                <img
                                    src={githubLogo}
                                    className="h-12 object-contain relative "
                                ></img>
                            </span>
                        </button>
                    </div>

                    <Link to="/signup">
                        <button
                            type="button"
                            className="opacity-60 m-3 hover:-translate-y-1 transition-all active:text-[#ED4015] active:opacity-100 active:text-[+15px] min-w-full"
                        >
                            <span>New to PadhaiHub? </span>
                            Create an account
                        </button>
                    </Link>
                </form>
            </section>
        </>
    );
};

export default Login;
