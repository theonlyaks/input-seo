export const metadata = {
  title: 'Build your online store for free - InputStore',
  description: 'InputStore offers a fully customizable brand page for business owners. Boost your e-commerce brand using InputStore and start selling online.  ',
  alternates: {
    canonical: 'https://sell.input.store/',
  }
}

import Hero from '@/components/hero'
import Features from '@/components/features'
import FeaturesBlocks from '@/components/features-blocks'
import Testimonials from '@/components/testimonials'
import Newsletter from '@/components/newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturesBlocks />
      <Testimonials />
    </>
  )
}
