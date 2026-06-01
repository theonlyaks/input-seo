export const metadata = {
    title: "Start selline online with InputStore for free",
    description:
      " Selling online is the key to unlocking unlimited growth opportunities for your business. So get ready to supercharge your sales.",
    alternates: {
      canonical: "https://sell.input.store/sell-online",
    },
  };
  import FeaturesBlocks from '@/components/features-blocks'

  export default function Features() {
    return (
      <>
      <br/><br/>
          <FeaturesBlocks />
          <br /><br />
        <h3 className="h3 mb-8 text-center"> So why wait? </h3>
        <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center" data-aos="zoom-y-out" data-aos-delay="300">
                <div>
                  <a className="btn text-white bg-[#3b42ca] hover:bg-[#0F17BF] w-full mb-4 sm:w-auto sm:mb-0" href="https://seller.input.store/public/signup">Get started for free</a>
                </div>
                <div>
                  <a className="btn text-white bg-gray-900 hover:bg-gray-800 w-full sm:w-auto sm:ml-4" href="/contact-us">Contact us</a>
                </div>
              </div>
      <br /><br />
      </>
    );
  }
  