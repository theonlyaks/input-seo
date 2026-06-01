import Logo from './logo'

export default function Footer() {
  return (
    <footer>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Top area: Blocks */}
        <div className="grid sm:grid-cols-12 gap-8 py-8 md:py-12 border-t border-gray-200">

          {/* 1st block */}
          <div className="col-span-12 text-center mx-auto ">
            <div className="mb-2 mx-10 ">
              <Logo />
            </div>
            {/* <div className="text-sm text-gray-600">
              <a href="#0" className="text-gray-600 hover:text-gray-900 hover:underline transition duration-150 ease-in-out">Terms</a> · <a href="#0" className="text-gray-600 hover:text-gray-900 hover:underline transition duration-150 ease-in-out">Privacy Policy</a>
            </div> */}
            <div className="text-sm text-gray-600 text-center">&copy; InputStore.</div>

          </div>

        <br/>

        </div>

      </div>
    </footer>
  )
}
