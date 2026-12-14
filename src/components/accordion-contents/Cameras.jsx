import Card from "../Card";

const cameras = [
  {
    id: "c1",
    title: "Wyze Cam v4",
    description: "The clearest Wyze Cam ever made.",
    colors: ["white", "gray", "black"],
    price: 35.98,
    discountPercent: 22.23,
    image: "/images/cameras/1/wyze-cam-v4.png",
  },
  {
    id: "c2",
    title: "Wyze Cam Pan v3",
    description: "360° pan and 180° tilt security camera.",
    colors: ["white", "black"],
    price: 39.98,
    discountPercent: 12.5,
    image: "/images/cameras/2/wyze-cam-pan-v3.png",
  },
  {
    id: "c3",
    title: "Wyze Cam Floodlight v2",
    description:
      "2K floodlight camera with a 160° wide-angle view for your garage.",
    colors: ["white", "black"],
    price: 89.98,
    discountPercent: 22.23,
    image: "/images/cameras/3/wyze-cam-floodlight-v2.png",
  },
  {
    id: "c4",
    title: "Wyze Duo Cam Doorbell",
    description: "Two cameras. Two views. Double the porch protection.",
    colors: ["black"],
    price: 69.98,
    discountPercent: 0,
    image: "/images/cameras/4/wyze-duo-cam-doorbell.png",
  },
  {
    id: "c5",
    title: "Wyze Battery Cam Pro",
    description:
      "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.",
    colors: ["white", "black"],
    price: 89.98,
    discountPercent: 0,
    image: "/images/cameras/5/wyze-battery-cam-pro.png",
  },
];

export default function Cameras() {
  return (
    <>
      {cameras.map((camera, i) => (
        <Card key={camera.id} item={camera} index={i} />
      ))}
    </>
  );
}
