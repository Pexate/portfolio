import { useRef, type RefObject } from "react";

export default function Main() {
  const circleRef1 = useRef<HTMLDivElement>(null);
  const circleRef2 = useRef<HTMLDivElement>(null);
  const circleRef3 = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-fuchsia-950 w-full h-screen text-emerald-500 flex items-center justify-center">
      <div className="max-w-7xl w-full h-full flex items-center justify-around">
        <img src="/src/assets/tonci.png" className="w-64" />

        <div className="h-5/6 w-min">
          <div className="relative w-128 h-full">
            <DistortedCircle
              content="chat"
              fgColor="purple"
              bgColor="green"
              style="right-0 bottom-0 w-auto h-2/7 min-h-32 aspect-square"
              ref={circleRef1}
            />

            <DistortedCircle
              content="info"
              fgColor="purple"
              bgColor="green"
              style="top-2/5 left-1/2 -translate-y-2/5 w-auto h-2/7 min-h-32 aspect-square"
              ref={circleRef2}
            />
            <DistortedCircle
              content="code"
              fgColor="purple"
              bgColor="green"
              style="w-auto h-2/7 aspect-square left-0 top-0 min-h-32"
              ref={circleRef3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

type DistortedCircleContents = "code" | "chat" | "info" | "note";
type DistortedCircleColors = "purple" | "green" | "";
type DistortedCircleProps = {
  content?: DistortedCircleContents;
  style?: string;
  fgColor?: DistortedCircleColors;
  bgColor?: DistortedCircleColors;
  ref?: RefObject<HTMLDivElement | null>;
};

function DistortedCircle({
  content,
  style,
  fgColor,
  bgColor,
  ref,
}: DistortedCircleProps) {
  return (
    <div className={"absolute " + style} ref={ref}>
      <div className="relative w-full h-full">
        <img
          src={`/src/assets/distorted-krug${
            bgColor !== "" ? `-${bgColor}` : ""
          }.png`}
          className="absolute"
        />
        <img
          src={`/src/assets/${content}${
            fgColor !== "" ? `-${fgColor}` : ""
          }.png`}
          className="absolute w-3/5 h-3/5 top-1/2 left-1/2 -translate-1/2"
        />
      </div>
    </div>
  );
}
