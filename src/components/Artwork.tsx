export default function Artwork() {
  return (
    <figure className="relative mx-auto w-full max-w-[405px] text-accent lg:mx-0 lg:justify-self-end">
      <svg viewBox="0 0 400 280" role="img" aria-label="Editorial diagram of intersecting orbits and connected nodes" className="block w-full">
        <defs>
          <pattern id="editorial-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0v16" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth=".7" /></pattern>
        </defs>
        <rect x="8" y="10" width="384" height="256" fill="#f3f3ef" />
        <rect x="8" y="10" width="384" height="256" fill="url(#editorial-grid)" stroke="currentColor" strokeOpacity=".25" />
        <g fill="none" stroke="currentColor">
          <path d="M8 23V10h13m358 0h13v13M8 253v13h13m358 0h13v-13" />
          <path d="M31 138H369M200 30V247" strokeDasharray="3 5" opacity=".45" />
          <circle cx="200" cy="138" r="96" strokeDasharray="2 5" opacity=".55" />
          <circle cx="200" cy="138" r="69" opacity=".45" />
          <ellipse cx="200" cy="138" rx="147" ry="56" transform="rotate(-26 200 138)" strokeWidth="1.15" />
          <ellipse cx="200" cy="138" rx="147" ry="56" transform="rotate(26 200 138)" strokeWidth="1.15" />
          <ellipse cx="200" cy="138" rx="51" ry="105" transform="rotate(19 200 138)" strokeWidth="1.15" />
          <path d="m81 96 119 42 122-51m-122 51 89 72m-89-72-91 55m91-55 34-99" opacity=".55" />
          <path d="M43 45h9m-4.5-4.5v9m303 179h9m-4.5-4.5v9M351 47h9m-4.5-4.5v9M43 227h9m-4.5-4.5v9" />
        </g>
        <g fill="currentColor"><circle cx="200" cy="138" r="7"/><circle cx="81" cy="96" r="4"/><circle cx="322" cy="87" r="4.5"/><circle cx="234" cy="39" r="3"/><circle cx="289" cy="210" r="4"/><circle cx="109" cy="193" r="3.5"/><circle cx="188" cy="218" r="3"/></g>
        <g fill="#faf8f4" stroke="currentColor"><circle cx="200" cy="138" r="2"/><circle cx="136" cy="67" r="3"/><circle cx="264" cy="157" r="3"/><circle cx="162" cy="171" r="3"/><circle cx="333" cy="190" r="3"/></g>
      </svg>
      <figcaption className="flex justify-between px-2 text-[12px] font-medium tracking-[.13em] uppercase"><span>Fig. 01</span><span>The decentralized web</span></figcaption>
    </figure>
  )
}
