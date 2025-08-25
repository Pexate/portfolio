export default function Main() {
  return (
    <div className="bg-fuchsia-950 w-full h-screen text-emerald-500">
      <div>
        <div className="relative w-48 h-48">
          <img
            src="/src/assets/distorted-krug-green.png"
            alt="code"
            className="absolute"
          />
          <img
            src="/src/assets/code-purple.png"
            alt="code"
            className="absolute w-32 h-32 top-1/2 left-1/2 -translate-1/2"
          />
        </div>
        <div className="relative w-48 h-48">
          <img
            src="/src/assets/distorted-krug-green.png"
            alt="code"
            className="absolute rotate-270"
          />
          <img
            src="/src/assets/info-purple.png"
            alt="code"
            className="absolute w-32 h-32 top-1/2 left-1/2 -translate-1/2"
          />
        </div>
        <DistortedCircle />
      </div>
    </div>
  );
}

type DistortedCircleContents = "code" | "chat" | "info";
type DistortedCircleColors = "purple" | "green" | "";
type DistortedCircleProps = {
  content?: DistortedCircleContents;
  style?: string;
  fgColor?: DistortedCircleColors;
  bgColor?: DistortedCircleColors;
};

function DistortedCircle({
  content,
  style,
  fgColor,
  bgColor,
}: DistortedCircleProps) {
  return (
    <div className={"relative w-48 h-48 " + style}>
      <img
        src={`/src/assets/${content}${fgColor !== "" ? `-${fgColor}` : ""}.png`}
        className="absolute rotate-90"
      />
      <img
        src={`/src/assets/distorted-krug${
          bgColor !== "" ? `-${bgColor}` : ""
        }.png`}
        className="absolute w-32 h-32 top-1/2 left-1/2 -translate-1/2"
      />
    </div>
  );
}
