import BorderImg from "./assets/border.png"
function App() {
  return (
    <div className="h-screen relative pt-px overflow-y-hidden">
      <header className="fixed top-0 z-50 w-full flex justify-between px-24 py-6 border-b border-b-[#434343] bg-[#01030b05]">
        <img
          decoding="auto"
          // sizes="100vw"
          srcSet="https://framerusercontent.com/images/G2ujcdt0pI3h3UBdbW0NClLNjwk.png?scale-down-to=512&width=960&height=320 512w,https://framerusercontent.com/images/G2ujcdt0pI3h3UBdbW0NClLNjwk.png?width=960&height=320 960w"
          src="https://framerusercontent.com/images/G2ujcdt0pI3h3UBdbW0NClLNjwk.png?width=960&height=320"
          alt="Logo"
          className="w-[100px] h-10 object-cover"
        />

        <button className="bg-[#eb4d21] text-xl px-6 py-5 cursor-pointer text-white relative group">
          Contact us
          <div className="absolute right-2 top-0 z-50
                   transform transition-transform duration-300
                   group-hover:rotate-90 flex justify-center items-center origin-center size-[15px]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Add">
              <title>Add</title>
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            </svg>

          </div>
        </button>


      </header>

      <section className="mt-29 max-w-[1320px] h-full mx-auto border-x border-x-white text-white relative z-20">
        <div className="px-10 pt-56">
          <h1 className=" text-[64px] font-semibold leading-tight">
            <p>
              Zephyr Fusion:
            </p>
            <p>
              In-orbit fusion energy
            </p>
          </h1>
          <p className="text-[#bac7c3] font-bold mt-5 w-1/3">
            Building megawatt-class satellite power sources to unlock the industrial potential of orbit.
          </p>
        </div>

        <div className="absolute bottom-0 -translate-y-[180%]">
          <img src={BorderImg} alt="" />
        </div>
      </section>

      <div className="absolute top-0 left-0 w-full h-full rotate-y-180 bg-[#010206]">
        <video
          src="https://www.pexels.com/download/video/1851190/"
          loop
          preload=""
          muted
          playsInline
          style={{
            cursor: "auto",
            width: "100%",
            height: "100%",
            borderRadius: 0,
            display: "block",
            objectFit: "cover",
            backgroundColor:
              "rgba(1, 3, 11, 0)",
            objectPosition: "50% 50%"
          }}
          autoPlay
        />
      </div>



    </div>
  )
}

export default App