// Ad Studio mark — three rising bars in a 120×120 space. Geometry is fixed;
// only the three colors change between variants. Defaults = the navy-tile
// badge, which sits cleanly on any header background.
export function LogoMark({
  size = 32,
  tile = '#001026',
  ink = '#f6f3ea',
  accent = '#46d98a',
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Ad Studio">
      {tile && <rect width="120" height="120" rx="26" fill={tile} />}
      <rect x="28" y="66" width="16" height="24" rx="2" fill={ink} />
      <rect x="52" y="48" width="16" height="42" rx="2" fill={ink} />
      <rect x="76" y="30" width="16" height="60" rx="2" fill={accent} />
    </svg>
  )
}
