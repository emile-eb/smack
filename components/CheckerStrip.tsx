type CheckerStripProps = {
  height?: string;
  className?: string;
};

export default function CheckerStrip({ height = "h-4", className = "" }: CheckerStripProps) {
  return <div className={`checker-strip w-full ${height} ${className}`.trim()} />;
}
