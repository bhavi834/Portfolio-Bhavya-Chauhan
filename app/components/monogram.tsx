/** The BC mark: a B and an amber C that overlap. The same paths are used in icon.svg. */
export function Monogram({ size = 34 }: { size?: number }) {
  return <svg className="monogram" width={size} height={size} viewBox="6 6 54 52" fill="none" strokeWidth="4.5" strokeLinecap="square" aria-hidden="true">
    <path stroke="currentColor" d="M13 14v36M13 14h10c11 0 11 17 0 17H13m10 0c13 0 13 19 0 19H13" />
    <path className="monogram-c" d="M53 22c-5-10-19-6-19 10s14 20 19 10" />
  </svg>;
}
