/* An explicit `color` always wins; otherwise an icon takes its tone from the
   active theme. */
import Svg, { Path, Rect, Circle } from "react-native-svg";
import { useThemeColors } from "./theme";

export interface IconProps {
  size?: number;
  color?: string;
}

type IconTone = "fg" | "muted" | "subtle" | "accent" | "forest";

function base(size: number) {
  return { width: size, height: size, viewBox: "0 0 24 24", fill: "none" } as const;
}

const stroke = (color: string, width = 1.5) =>
  ({ stroke: color, strokeWidth: width, strokeLinecap: "square" }) as const;

function useIconColor(override: string | undefined, tone: IconTone = "fg"): string {
  const colors = useThemeColors();
  if (override) return override;
  switch (tone) {
    case "muted":
      return colors.fgMuted;
    case "subtle":
      return colors.fgSubtle;
    case "accent":
      return colors.accent;
    case "forest":
      return colors.forest;
    default:
      return colors.fg;
  }
}

export function IconHome({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M3 11 12 3l9 8" {...stroke(c)} />
      <Path d="M5 9.5V21h14V9.5" {...stroke(c)} />
    </Svg>
  );
}

export function IconSwap({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M3.5 8H17M14 4l4 4-4 4" {...stroke(c)} />
      <Path d="M20.5 16H7M10 12l-4 4 4 4" {...stroke(c)} />
    </Svg>
  );
}

export function IconSettings({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M3 7h11M19 7h2M3 17h2M10 17h11" {...stroke(c)} />
      <Circle cx={16} cy={7} r={2.4} {...stroke(c)} />
      <Circle cx={7} cy={17} r={2.4} {...stroke(c)} />
    </Svg>
  );
}

export function IconActivity({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M2 12h4l3-8 5 16 3-8h5" {...stroke(c)} />
    </Svg>
  );
}

export function IconCopy({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Rect x={9} y={9} width={11} height={11} {...stroke(c)} />
      <Path d="M5 15V5h10" {...stroke(c)} />
    </Svg>
  );
}

export function IconChevronRight({ size = 18, color }: IconProps) {
  const c = useIconColor(color, "subtle");
  return (
    <Svg {...base(size)}>
      <Path d="m9 5 7 7-7 7" {...stroke(c)} />
    </Svg>
  );
}

export function IconChevronDown({ size = 18, color }: IconProps) {
  const c = useIconColor(color, "subtle");
  return (
    <Svg {...base(size)}>
      <Path d="m6 9 6 6 6-6" {...stroke(c)} />
    </Svg>
  );
}

export function IconChevronLeft({ size = 20, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="m15 6-6 6 6 6" {...stroke(c)} />
    </Svg>
  );
}

export function IconArrowRight({ size = 18, color }: IconProps) {
  const c = useIconColor(color, "subtle");
  return (
    <Svg {...base(size)}>
      <Path d="M4 12h14M14 7l5 5-5 5" {...stroke(c)} />
    </Svg>
  );
}

export function IconClose({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M6 6l12 12M18 6 6 18" {...stroke(c)} />
    </Svg>
  );
}

export function IconCheck({ size = 18, color }: IconProps) {
  const c = useIconColor(color, "forest");
  return (
    <Svg {...base(size)}>
      <Path d="m5 12.5 5 5L19 7" {...stroke(c)} />
    </Svg>
  );
}

/** A heavier tick for confirmations and progress rows. */
export function IconCheckBold({ size = 18, color }: IconProps) {
  const c = useIconColor(color, "forest");
  return (
    <Svg {...base(size)}>
      <Path d="M20 6 9 17l-5-5" {...stroke(c, 2)} />
    </Svg>
  );
}

export function IconLink({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 1 0-6-6l-1.5 1.5" {...stroke(c)} />
      <Path d="M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 1 0 6 6L12.5 17" {...stroke(c)} />
    </Svg>
  );
}

export function IconDeposit({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" {...stroke(c)} />
      <Path d="M4 19h16" {...stroke(c)} />
    </Svg>
  );
}

/** Long down-arrow used on the home Deposit action. */
export function IconArrowDown({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M12 5v13M6 13l6 6 6-6" {...stroke(c)} />
    </Svg>
  );
}

/** Diagonal out-arrow used on the home Send action. */
export function IconSend({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M6 18 18 6M7 6h11v11" {...stroke(c)} />
    </Svg>
  );
}

/** Up/down pair used on the home swap action. */
export function IconSwapVertical({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M7 4v13M3 8l4-4 4 4M17 20V7M13 16l4 4 4-4" {...stroke(c)} />
    </Svg>
  );
}

/** Down/up arrow pair used on the trade flip control. */
export function IconFlip({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M8 4v13M4 13l4 4 4-4" {...stroke(c)} />
      <Path d="M16 20V7M12 11l4-4 4 4" {...stroke(c)} />
    </Svg>
  );
}

export function IconInfo({ size = 16, color }: IconProps) {
  const c = useIconColor(color, "muted");
  return (
    <Svg {...base(size)}>
      <Circle cx={12} cy={12} r={9} {...stroke(c)} />
      <Path d="M12 11v6M12 7.5v1" {...stroke(c)} />
    </Svg>
  );
}

export function IconRefresh({ size = 16, color }: IconProps) {
  const c = useIconColor(color, "muted");
  return (
    <Svg {...base(size)}>
      <Path d="M20 12a8 8 0 1 0-2.3 5.6" {...stroke(c)} />
      <Path d="M20 6v6h-6" {...stroke(c)} />
    </Svg>
  );
}

export function IconExpand({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" {...stroke(c)} />
      <Path d="M7 12h10" {...stroke(c)} />
    </Svg>
  );
}

export function IconWallet({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Rect x={3} y={6} width={18} height={13} {...stroke(c)} />
      <Path d="M3 10h18M16 14.5h2" {...stroke(c)} />
    </Svg>
  );
}

/** Card outline without the chip mark: the payment-method glyph. */
export function IconCard({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Rect x={3} y={6} width={18} height={13} {...stroke(c)} />
      <Path d="M3 10h18" {...stroke(c)} />
    </Svg>
  );
}

export function IconShield({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M12 3l7 2.6v5.6c0 4.4-2.8 7.3-7 8.8-4.2-1.5-7-4.4-7-8.8V5.6L12 3Z" {...stroke(c)} />
    </Svg>
  );
}

/** A caution: the triangle, in saffron unless told otherwise. */
export function IconWarning({ size = 16, color }: IconProps) {
  const colors = useThemeColors();
  const c = color ?? colors.saffron;
  return (
    <Svg {...base(size)}>
      <Path d="M12 4 21 20H3L12 4Z" {...stroke(c)} />
      <Path d="M12 10v5M12 17.5v.5" {...stroke(c)} />
    </Svg>
  );
}

/** A problem: the circled bang, in the error red unless told otherwise. */
export function IconAlert({ size = 16, color }: IconProps) {
  const colors = useThemeColors();
  const c = color ?? colors.error;
  return (
    <Svg {...base(size)}>
      <Circle cx={12} cy={12} r={9} {...stroke(c)} />
      <Path d="M12 7v6M12 16v1" {...stroke(c)} />
    </Svg>
  );
}

/** A keypad's delete key. */
export function IconBackspace({ size = 24, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M8 5h13v14H8l-6-7 6-7Z" {...stroke(c)} />
      <Path d="m11 9 6 6M17 9l-6 6" {...stroke(c)} />
    </Svg>
  );
}

/** Edit this value: the pencil. */
export function IconEdit({ size = 16, color }: IconProps) {
  const c = useIconColor(color, "subtle");
  return (
    <Svg {...base(size)}>
      <Path d="M4 20h4L19 9l-4-4L4 16v4Z" {...stroke(c)} />
      <Path d="m13 7 4 4" {...stroke(c)} />
    </Svg>
  );
}

/* The buttons Safari shows on its way to Add to Home Screen, redrawn in the
   kit's line style so install instructions can point at them: Share, the
   ••• More button (iOS 26), the Page Menu button (iOS 27), and Add to Home
   Screen's plus-in-a-square. */

export function IconShare({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M8.5 9H5v12h14V9h-3.5" {...stroke(c)} />
      <Path d="M12 3v12M8 7l4-4 4 4" {...stroke(c)} />
    </Svg>
  );
}

export function IconMore({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Circle cx={5} cy={12} r={1.6} fill={c} />
      <Circle cx={12} cy={12} r={1.6} fill={c} />
      <Circle cx={19} cy={12} r={1.6} fill={c} />
    </Svg>
  );
}

export function IconPageMenu({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M4 6h16M4 12h16M4 18h10" {...stroke(c)} />
    </Svg>
  );
}

export function IconPlusSquare({ size = 21, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Rect x={3.5} y={3.5} width={17} height={17} {...stroke(c)} />
      <Path d="M12 8v8M8 12h8" {...stroke(c)} />
    </Svg>
  );
}

/** Scanning a QR code: the viewfinder brackets. */
export function IconScan({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" {...stroke(c)} />
      <Path d="M8 12h8" {...stroke(c)} />
    </Svg>
  );
}

/** No camera, or no access to one: the camera struck through. */
export function IconCameraOff({ size = 18, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M3 7h4l2-3h6l2 3h4v13H3z" {...stroke(c)} />
      <Circle cx={12} cy={13} r={3.5} {...stroke(c)} />
      <Path d="M3 3l18 18" {...stroke(c)} />
    </Svg>
  );
}

function ActivityGlyph({ d, size, color }: IconProps & { d: string }) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size ?? 18)}>
      <Path d={d} {...stroke(c)} strokeLinejoin="miter" />
    </Svg>
  );
}

/** Money out: the arrow leaving to the top right. Also "opens elsewhere". */
export function IconArrowOut({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M7 17 17 7M8 7h9v9" size={size} color={color} />;
}

/** Money in: the arrow arriving at the bottom left. */
export function IconArrowIn({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M17 7 7 17M16 17H7V8" size={size} color={color} />;
}

/** A deposit: down into the tray. */
export function IconTray({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M12 3v12M7 10l5 5 5-5M4 20h16" size={size} color={color} />;
}

/** An account: the wallet with its flap. */
export function IconAccount({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M3 7h18v12H3zM3 7V5h14v2M15 13h3" size={size} color={color} />;
}

/** Signing in: the arrow through the door. */
export function IconSignIn({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M14 4h6v16h-6M3 12h11M10 8l4 4-4 4" size={size} color={color} />;
}

/** Time: signing sessions, pending states and the Activity tab. */
export function IconClock({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l3 3" size={size} color={color} />;
}

/** A passkey: a plain key. The FIDO mark stays on ceremony buttons. */
export function IconKey({ size = 18, color }: IconProps) {
  return (
    <ActivityGlyph d="M11 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM11 12h10M18 12v3M15 12v2" size={size} color={color} />
  );
}

/** Sharing: up and out of the tray. The detail screen's Share action;
    IconShare is Safari's own button, drawn for install steps. */
export function IconShareOut({ size = 16, color }: IconProps) {
  const c = useIconColor(color);
  return (
    <Svg {...base(size)}>
      <Path d="M12 3v13M7 8l5-5 5 5" {...stroke(c)} strokeLinejoin="miter" />
      <Path d="M5 12v8h14v-8" {...stroke(c)} strokeLinejoin="miter" />
    </Svg>
  );
}

/** A receipt: a transaction not yet known to be any kind. */
export function IconReceipt({ size = 18, color }: IconProps) {
  return (
    <ActivityGlyph d="M5 3h14v18l-2-1.5L15 21l-2-1.5L11 21l-2-1.5L7 21l-2-1.5zM8 8h8M8 12h8M8 16h5" size={size} color={color} />
  );
}

/** A program: angle brackets. */
export function IconCode({ size = 18, color }: IconProps) {
  return <ActivityGlyph d="M8 8 4 12l4 4M16 8l4 4-4 4" size={size} color={color} />;
}
