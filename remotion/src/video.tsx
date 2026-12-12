import React from "react";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import {
  Audio,
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

const palette = {
  ink: "#111127",
  paper: "#F7F5FF",
  yellow: "#FFE14A",
  pink: "#FF5CA8",
  cyan: "#4DE6D1",
  violet: "#9274FF",
};

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const Pop: React.FC<{
  children: React.ReactNode;
  start?: number;
  style?: React.CSSProperties;
}> = ({ children, start = 0, style }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - start, [0, 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.35)),
  });
  const opacity = interpolate(frame - start, [0, 5], [0, 1], clamp);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${(1 - progress) * 55}px) scale(${0.88 + progress * 0.12})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Background: React.FC<{ accent: string; variant?: number }> = ({
  accent,
  variant = 0,
}) => {
  const frame = useCurrentFrame();
  const shift = Math.sin(frame / 19) * 24;
  return (
    <AbsoluteFill style={{ backgroundColor: palette.ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          right: -330 + shift,
          top: variant % 2 === 0 ? -280 : 220,
          background: accent,
          opacity: 0.14,
          filter: "blur(2px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 580,
          height: 580,
          borderRadius: "50%",
          left: -290,
          bottom: -180 + shift,
          border: `3px solid ${accent}`,
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.12,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.42) 1.5px, transparent 1.5px)",
          backgroundSize: "38px 38px",
          maskImage: "linear-gradient(to bottom, black, transparent 78%)",
        }}
      />
    </AbsoluteFill>
  );
};

const Label: React.FC<{ children: React.ReactNode; accent: string }> = ({
  children,
  accent,
}) => (
  <div
    dir="rtl"
    style={{
      alignSelf: "center",
      color: accent,
      fontFamily: "Cairo",
      fontSize: 30,
      fontWeight: 800,
      letterSpacing: 0,
    }}
  >
    {children}
  </div>
);

const Progress: React.FC<{ accent: string; completed: number }> = ({
  accent,
  completed,
}) => (
  <div
    style={{
      position: "absolute",
      left: 76,
      right: 76,
      bottom: 76,
      height: 8,
      borderRadius: 10,
      background: "rgba(255,255,255,0.18)",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${completed}%`,
        background: accent,
        borderRadius: 10,
      }}
    />
  </div>
);

const TimerIcon: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 180,
}) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
    <circle cx="90" cy="98" r="63" stroke={color} strokeWidth="9" />
    <path d="M90 59V99L119 116" stroke={color} strokeWidth="9" strokeLinecap="round" />
    <path d="M72 18H108M90 19V34" stroke={color} strokeWidth="9" strokeLinecap="round" />
    <path d="M133 48L145 36" stroke={color} strokeWidth="9" strokeLinecap="round" />
  </svg>
);

const ExampleIcon: React.FC<{ type: "bed" | "message" | "cup"; color: string }> = ({
  type,
  color,
}) => {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (type === "bed") {
    return (
      <svg width="168" height="140" viewBox="0 0 168 140">
        <path {...common} d="M22 104V46M22 83H146V112M22 61H62C74 61 80 70 80 83M80 83V61H120C136 61 146 70 146 83M39 112V124M132 112V124" />
        <path {...common} d="M31 48C31 38 39 31 49 31C59 31 67 38 67 48" />
      </svg>
    );
  }
  if (type === "message") {
    return (
      <svg width="152" height="140" viewBox="0 0 152 140">
        <path {...common} d="M23 27H129V101H73L43 123V101H23V27Z" />
        <path {...common} d="M47 64H48M76 64H77M105 64H106" strokeWidth="12" />
      </svg>
    );
  }
  return (
    <svg width="150" height="140" viewBox="0 0 150 140">
      <path {...common} d="M25 42H107V93C107 111 94 124 76 124H57C39 124 25 111 25 93V42Z" />
      <path {...common} d="M107 55H119C134 55 136 81 119 86H107M43 23C36 14 49 11 42 3M71 23C64 14 77 11 70 3" />
    </svg>
  );
};

const Headline: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, size = 78, color = palette.paper, style }) => (
  <div
    dir="rtl"
    style={{
      color,
      fontFamily: "Cairo",
      fontSize: size,
      fontWeight: 800,
      lineHeight: 1.38,
      textAlign: "center",
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </div>
);

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 90], [-9, 5], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 78 }}>
      <Background accent={palette.yellow} />
      <div style={{ zIndex: 1, display: "flex", flexDirection: "column", gap: 48, alignItems: "center" }}>
        <Pop start={5}>
          <div
            style={{
              background: palette.yellow,
              color: palette.ink,
              borderRadius: 30,
              padding: "12px 30px",
              fontFamily: "Cairo",
              fontSize: 29,
              fontWeight: 800,
              transform: `rotate(${rotation}deg)`,
            }}
          >
            قاعدة الدقيقتين
          </div>
        </Pop>
        <Pop start={12}>
          <Headline size={91}>
            تؤجل كل شيء؟
            <br />
            <span style={{ color: palette.yellow }}>جرّب هذا</span>
          </Headline>
        </Pop>
        <Pop start={27}>
          <div style={{ transform: "rotate(-7deg)" }}>
            <TimerIcon color={palette.yellow} size={210} />
          </div>
        </Pop>
      </div>
      <Progress accent={palette.yellow} completed={15} />
    </AbsoluteFill>
  );
};

const Rule: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 78 }}>
    <Background accent={palette.cyan} variant={1} />
    <div style={{ zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <Pop start={3}>
        <Label accent={palette.cyan}>الفكرة بسيطة</Label>
      </Pop>
      <Pop start={8}>
        <Headline size={68}>
          إذا كانت المهمة تأخذ
          <br />
          <span style={{ color: palette.cyan }}>أقل من دقيقتين،</span>
        </Headline>
      </Pop>
      <Pop start={22}>
        <div
          dir="rtl"
          style={{
            color: palette.ink,
            background: palette.cyan,
            padding: "19px 42px",
            borderRadius: 25,
            fontFamily: "Cairo",
            fontSize: 76,
            fontWeight: 800,
            boxShadow: "0 16px 0 rgba(77,230,209,0.2)",
          }}
        >
          أنجزها الآن
        </div>
      </Pop>
      <Pop start={30}>
        <TimerIcon color={palette.cyan} size={145} />
      </Pop>
    </div>
    <Progress accent={palette.cyan} completed={35} />
  </AbsoluteFill>
);

const Example: React.FC<{
  number: string;
  title: string;
  icon: "bed" | "message" | "cup";
  accent: string;
}> = ({ number, title, icon, accent }) => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [0, 10], [90, 0], clamp);
  const scale = interpolate(frame, [0, 12], [0.85, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 78 }}>
      <Background accent={accent} variant={Number(number)} />
      <div style={{ zIndex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
        <div
          style={{
            transform: `translateY(${slide}px) scale(${scale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
            width: "100%",
          }}
        >
          <Label accent={accent}>مثال {number} من 3</Label>
          <div
            style={{
              width: 290,
              height: 250,
              borderRadius: 70,
              background: `${accent}20`,
              border: `3px solid ${accent}70`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ExampleIcon type={icon} color={accent} />
          </div>
          <Headline size={80}>{title}</Headline>
        </div>
        <Pop start={15}>
          <div style={{ display: "flex", gap: 16 }}>
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                style={{
                  width: dot === Number(number) - 1 ? 44 : 15,
                  height: 15,
                  borderRadius: 20,
                  background: dot === Number(number) - 1 ? accent : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </div>
        </Pop>
      </div>
      <Progress accent={accent} completed={50 + Number(number) * 4} />
    </AbsoluteFill>
  );
};

const BigTask: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 70], [-8, 8], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 78 }}>
      <Background accent={palette.pink} variant={1} />
      <div style={{ zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
        <Pop start={3}>
          <Headline size={77}>والمهمة الكبيرة؟</Headline>
        </Pop>
        <Pop start={12}>
          <div style={{ transform: `rotate(${rotation}deg)` }}>
            <TimerIcon color={palette.pink} size={155} />
          </div>
        </Pop>
        <Pop start={19}>
          <Headline size={74}>
            ابدأ بها
            <br />
            <span style={{ color: palette.pink }}>دقيقتين فقط</span>
          </Headline>
        </Pop>
      </div>
      <Progress accent={palette.pink} completed={78} />
    </AbsoluteFill>
  );
};

const Ending: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 78 }}>
    <Background accent={palette.yellow} />
    <div style={{ zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
      <Pop start={3}>
        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: 60,
            background: palette.yellow,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: "rotate(-8deg)",
            boxShadow: "0 20px 0 rgba(255,225,74,0.2)",
          }}
        >
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none">
            <path d="M29 15H83V99L56 80L29 99V15Z" stroke={palette.ink} strokeWidth="9" strokeLinejoin="round" />
          </svg>
        </div>
      </Pop>
      <Pop start={10}>
        <Headline size={70}>
          احفظ الفيديو
          <br />
          وأرسله لصديق
          <br />
          <span style={{ color: palette.yellow }}>يؤجل دائماً</span>
        </Headline>
      </Pop>
      <Pop start={25}>
        <div
          dir="rtl"
          style={{
            color: palette.ink,
            background: palette.yellow,
            borderRadius: 999,
            padding: "13px 34px",
            fontFamily: "Cairo",
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          دقيقتان تكفيان لتبدأ
        </div>
      </Pop>
    </div>
    <Progress accent={palette.yellow} completed={100} />
  </AbsoluteFill>
);

export const TwoMinuteRule: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: palette.ink }}>
    <Sequence from={0} durationInFrames={90}>
      <Intro />
    </Sequence>
    <Sequence from={90} durationInFrames={120}>
      <Rule />
    </Sequence>
    <Sequence from={210} durationInFrames={60}>
      <Example number="1" title="رتّب سريرك" icon="bed" accent={palette.yellow} />
    </Sequence>
    <Sequence from={270} durationInFrames={60}>
      <Example number="2" title="رد على رسالة قصيرة" icon="message" accent={palette.cyan} />
    </Sequence>
    <Sequence from={330} durationInFrames={60}>
      <Example number="3" title="اغسل كوبك" icon="cup" accent={palette.pink} />
    </Sequence>
    <Sequence from={390} durationInFrames={90}>
      <BigTask />
    </Sequence>
    <Sequence from={480} durationInFrames={120}>
      <Ending />
    </Sequence>
    <Sequence from={12} durationInFrames={78}>
      <Audio src={staticFile("audio/intro.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={98} durationInFrames={112}>
      <Audio src={staticFile("audio/rule.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={220} durationInFrames={50}>
      <Audio src={staticFile("audio/bed.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={280} durationInFrames={50}>
      <Audio src={staticFile("audio/message.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={340} durationInFrames={50}>
      <Audio src={staticFile("audio/cup.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={393} durationInFrames={84}>
      <Audio src={staticFile("audio/big-task.mp3")} volume={0.95} />
    </Sequence>
    <Sequence from={490} durationInFrames={110}>
      <Audio src={staticFile("audio/ending.mp3")} volume={0.95} />
    </Sequence>
  </AbsoluteFill>
);
