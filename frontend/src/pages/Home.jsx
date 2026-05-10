import Navbar
from "../components/Navbar";

const Home = () => {

  return (

    <div className="
    min-h-screen
    bg-primary
    text-white">

      <Navbar />

      <div className="
      grid
      grid-cols-2
      px-20
      py-16">

        {/* LEFT */}

        <div className="
        flex
        flex-col
        justify-center">

          <h1 className="
          text-8xl
          font-bold">

            School

          </h1>

          <h2 className="
          text-6xl
          tracking-[10px]">

            MANAGEMENT

          </h2>

          <p className="
          mt-10
          text-gray-300
          max-w-md">

            Discover and manage schools
            through a futuristic academic
            management platform.

          </p>

        </div>

        {/* RIGHT */}

        <div className="
        flex
        justify-center">

          <div className="
          bg-secondary
          p-8
          rounded-[40px]">

            <div className="
            w-[350px]
            h-[250px]
            rounded-xl
            bg-gradient-to-r
            from-black
            to-indigo-700
            flex
            items-center
            justify-center">

              <h1 className="
              text-4xl">

                Map

              </h1>

            </div>

            <div className="
            bg-card
            text-primary
            mt-6
            rounded-xl
            p-8">

              <h2 className="
              text-3xl
              font-bold">

                ABC School

              </h2>

              <p className="mt-3">

                Delhi Road, India

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;