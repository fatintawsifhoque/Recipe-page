
import './App.css'

function App() {
  

  return (
    <>
      <section className="h-full w-screen md:flex md:justify-center md:bg-[#F3E5D8]">
    <div
      className="w-full md:w-[725px] bg-white md:rounded-2xl md:my-28 md:p-10 box-border relative"
    >

      <div
        className="w-full h-[250px] md:h-[300px] md:rounded-2xl overflow-hidden mb-11"
      >
        <img
          src="image-omelette.jpeg"
          alt="omelette"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col items-center md:block">
        <div className="w-[310px] md:w-full">
    
          <div>
            <h1 className="text-4xl font-bold mb-7">Simple Omelette Recipe</h1>
            <p className="mb-8">
              An easy and quick dish, perfect for any meal. This classic
              omelette combines beaten eggs cooked to perfection, optionally
              filled with your choice of cheese, vegetables, or meats.
            </p>
          </div>


          <div className="w-full rounded-lg bg-[#FFF7FC] p-7 box-border">
            <h2 className="font-bold text-[#704056] text-lg mb-5">
              Preparation time
            </h2>
            <ul className="list-disc">
              <li className="text-gray-600">
                <span className="font-bold text-gray-700">Total:</span>
                Approximately 10 minutes
              </li>
              <li className="text-gray-600">
                <span className="font-bold text-gray-700">Preparation: </span> 5
                minutes
              </li>
              <li className="text-gray-600">
                <span className="font-bold text-gray-700">Cooking:</span> 5 minutes
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-3xl mb-7 text-[#844631] pl-0">
              Ingredients
            </h2>
            <ul className="list-disc">
              <li className="text-gray-600 mb-0.5 ml-7">2-3 large eggs</li>
              <li className="text-gray-600 mb-0.5 ml-7">Salt, to taste</li>
              <li className="text-gray-600 mb-0.5 ml-7">Pepper, to taste</li>
              <li className="text-gray-600 mb-0.5 ml-7">
                1 tablespoon of butter or oil
              </li>
              <li className="text-gray-600 mb-0 ml-7">
                Optional fillings: cheese, diced vegetables, cooked meats, herbs
              </li>
            </ul>
          </div>

          <hr className="w-full my-5 border-gray-300" />
Name
          <div>
            <h2 className="font-bold text-3xl mb-7 text-[#844631] pl-0">
              Instructions
            </h2>
            <ol className="list-decimal">
              <li className="text-gray-600 mb-2 ml-7">
                <span className="font-bold text-gray-700">Beat the eggs:</span> In a
                bowl, beat the eggs with a pinch of salt and pepper until they
                are well mixed. You can add a tablespoon of water or milk for a
                fluffier texture.
              </li>
              <li className="text-gray-600 mb-2 ml-7">
                <span className="font-bold text-gray-700">Heat the pan:</span> Place
                a non-stick frying pan over medium heat and add butter or oil.
              </li>
              <li className="text-gray-600 mb-2 ml-7">
                <span className="font-bold text-gray-700">Cook the omelette:</span>
                Once the butter is melted and bubbling, pour in the eggs. Tilt
                the pan to ensure the eggs evenly coat the surface.
              </li>
              <li className="text-gray-600 mb-2 ml-7">
                <span className="font-bold text-gray-700"
                  >Add fillings (optional):</span
                >
                When the eggs begin to set at the edges but are still slightly
                runny in the middle, sprinkle your chosen fillings over one half
                of the omelette.
              </li>
              <li className="text-gray-600 mb-2 ml-7">
                <span className="font-bold text-gray-700">Fold and serve:</span> As
                the omelette continues to cook, carefully lift one edge and fold
                it over the fillings. Let it cook for another minute, then slide
                it onto a plate.
              </li>
              <li className="text-gray-600 mb-0 ml-7">
                <span className="font-bold text-gray-700">Enjoy:</span> Serve hot,
                with additional salt and pepper if needed.
              </li>
            </ol>
          </div>

          <hr className="w-full my-5 border-gray-300" />

        
          <div>
            <h2 className="font-bold text-3xl mb-7 text-[#844631]">Nutrition</h2>
            <p className="mb-8">
              The table below shows nutritional values per serving without the
              additional fillings.
            </p>
            <table className="table-auto w-full">
              <tbody>
                <tr>
                  <td className="w-[50%] border-b-2 border-gray-300 p-5 ">
                    Calories
                  </td>
                  <td
                    className="w-[50%] border-b-2 border-gray-300 text-[#844631] font-bold p-5"
                  >
                    277kcal
                  </td>
                </tr>

                <tr>
                  <td className="w-[50%] border-b-2 border-gray-300 p-5 ">
                    Carbs
                  </td>
                  <td
                    className="w-[50%] border-b-2 border-gray-300 text-[#844631] font-bold p-5"
                  >
                   0g
                  </td>
                </tr>
                <tr>
                  <td className="w-[50%] border-b-2 border-gray-300 p-5 ">
                    Protein
                  </td>
                  <td
                    className="w-[50%] border-b-2 border-gray-300 text-[#844631] font-bold p-5"
                  >
                   20g
                  </td>
                </tr>
                <tr>
                  <td className="w-[50%] p-5">
                    Fat
                  </td>
                  <td
                    className="w-[50%] text-[#844631] font-bold p-5"
                  >
                   22g
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-gray-200">
        <div className="text-center">
          <p className="text-lg text-gray-500 mb-2">Coded by</p>
          <a
            href="https://github.com/fatintawsifhoque"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-block"
          >
            <span
              className="text-2xl md:text-3xl font-bold bg-linear-to-r from-[#2E5A32] via-[#000000] to-[#2E5A32] bg-clip-text text-transparent bg-size-200 bg-pos-0 animate-pulse-slow"
            >
              Fatin Tawsif Hoque
            </span>
            <span
              className="ml-2 inline-block text-[#2E5A32] group-hover:text-[#000000] transition-colors duration-300 ease-in-out"
            >
              <i className="fab fa-github text-xl"></i>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
    </>
  )
}

export default App
