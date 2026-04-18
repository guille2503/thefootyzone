import { About } from "../components/about/About"
import { Gallery } from "../components/gallery/Gallery"
import { Services } from "../components/services/Services"
import { Testimonials } from "../components/testimonial/Testimonials"

export const HomePage = () => {
  return (
    <div>
      <Services />
      <Testimonials />
      <Gallery />
      <About />

    </div>
  )
}
