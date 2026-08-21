import React from "react";
import ImageSlider from "./components/ImageSlider";

export default function App() {
  return (
    <div>
      <ImageSlider
        url={"https://picsum.photos/v2/list"}
        limit={"10"}
        page={"10"}
      />
    </div>
  );
}
