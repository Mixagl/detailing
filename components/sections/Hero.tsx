import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

export default function Hero() {
  return (
    <section className="relative h-screen w-full">
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage
            src="/before.jpg"
            alt="До детейлинга"
            style={{ objectFit: "cover" }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src="/after.jpg"
            alt="После детейлинга"
            style={{ objectFit: "cover" }}
          />
        }
        defaultPosition={50}
        className="h-full w-full"
      />
    </section>
  );
}
