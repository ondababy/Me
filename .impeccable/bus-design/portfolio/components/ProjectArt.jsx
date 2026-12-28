/* Drawn illustrations, one per project. They are not screenshots. */
const qr = ['1110111', '1010101', '1110111', '0001000', '1110101', '1010010', '1110101'];

const Archive = () => (
  <>
    <rect x="292" y="62" width="150" height="196" rx="8" className="f-mid" transform="rotate(9 367 150)" />
    <rect x="270" y="54" width="150" height="196" rx="8" className="f-soft" transform="rotate(3 345 144)" />
    <rect x="244" y="44" width="150" height="196" rx="8" className="f-white" />
    {qr.flatMap((row, y) => [...row].map((on, x) => on === '1' && (
      <rect key={`${x}-${y}`} x={284 + x * 10} y={64 + y * 10} width="10.4" height="10.4" className="f-navy" />
    )))}
    {[154, 170, 186, 202].map((y, i) => <rect key={y} x="264" y={y} width={[110, 96, 110, 62][i]} height="6" rx="3" className="f-soft" />)}
    <rect x="60" y="102" width="206" height="50" rx="25" className="f-blue" />
    <circle cx="89" cy="125" r="8" className="l-white" />
    <path d="M95 131l7 7" className="l-white" />
    <rect x="116" y="123" width="112" height="8" rx="4" className="f-white" />
    <rect x="86" y="168" width="126" height="12" rx="6" className="f-mid" />
    <rect x="86" y="190" width="92" height="12" rx="6" className="f-mid" />
  </>
);

const Route = () => (
  <>
    <g className="l-street">
      {/* streets run past the picture so the map fills any frame */}
      <path d="M-300 -90H700M-300 -10H700M-300 70H700M-300 150H700M-300 226H700M-300 306H700M-300 386H700M-30 -300V600M60 -300V600M150 -300V600M252 -300V600M340 -300V600M430 -300V600M-300 439L700 -151" />
    </g>
    <path d="M60 226H150V150H252V70H334" className="l-route" pathLength="1" />
    {[[150, 226], [150, 150], [252, 150], [252, 70]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" className="stop" />)}
    <circle cx="60" cy="226" r="12" className="f-navy" />
    <path d="M340 74c-15-19-23-29-23-41a23 23 0 0 1 46 0c0 12-8 22-23 41z" className="f-coral" />
    <circle cx="340" cy="33" r="8" className="f-white" />
  </>
);

const Library = () => (
  <>
    {[[34, 34, 150, 'mid'], [72, 28, 170, 'navy'], [104, 40, 138, 'soft'], [148, 34, 162, 'mid'], [186, 46, 176, 'blue'], [236, 30, 146, 'navy'], [270, 38, 166, 'soft'], [312, 30, 154, 'mid'], [346, 26, 172, 'navy']].map(([x, w, h, c]) => (
      <rect key={x} x={x} y={234 - h} width={w} height={h} rx="3" className={`f-${c}`} />
    ))}
    <rect x="18" y="234" width="364" height="10" rx="5" className="f-navy" />
    <path d="M168 66V44h22M228 44h22v22M250 186v22h-22M190 208h-22v-22" className="l-coral" />
    <rect x="198" y="82" width="22" height="6" rx="3" className="f-white" />
    <rect x="198" y="96" width="22" height="6" rx="3" className="f-white" />
  </>
);

const Store = () => (
  <>
    <path d="M118 104h164l14 142H104z" className="f-blue" />
    <path d="M160 128V84a40 40 0 0 1 80 0v44" className="l-navy" />
    <circle cx="160" cy="130" r="6" className="f-navy" />
    <circle cx="240" cy="130" r="6" className="f-navy" />
    <rect x="276" y="142" width="84" height="104" rx="6" className="f-white" />
    {[162, 178, 194].map((y) => <rect key={y} x="290" y={y} width="34" height="6" rx="3" className="f-mid" />)}
    {[162, 178, 194].map((y) => <rect key={y} x="334" y={y} width="12" height="6" rx="3" className="f-mid" />)}
    <rect x="290" y="216" width="56" height="9" rx="4.5" className="f-navy" />
    <rect x="42" y="176" width="70" height="70" rx="6" className="f-navy" />
    <rect x="70" y="176" width="14" height="28" className="f-mid" />
  </>
);

const School = () => (
  <>
    <path d="M200 26V92" className="l-navy" />
    <path d="M202 28h42l-10 12 10 12h-42z" className="f-coral" />
    <rect x="36" y="130" width="328" height="112" rx="4" className="f-mid" />
    <path d="M136 118l64-40 64 40v124H136z" className="f-white" />
    <circle cx="200" cy="122" r="15" className="f-blue" />
    <path d="M200 113v10h7" className="l-white" />
    {[56, 94, 282, 320].flatMap((x) => [148, 192].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="24" height="28" rx="2" className="f-white" />))}
    <rect x="154" y="156" width="20" height="26" rx="2" className="f-soft" />
    <rect x="226" y="156" width="20" height="26" rx="2" className="f-soft" />
    <path d="M182 242v-46a18 18 0 0 1 36 0v46z" className="f-navy" />
    <rect x="18" y="242" width="364" height="8" rx="4" className="f-navy" />
  </>
);

const art = {
  archive: [Archive, '40 24 432 256', 'Drawing of a thesis page with a QR code and a search bar'],
  route: [Route, '0 0 400 280', 'Drawing of a street map with a route from start to destination'],
  store: [Store, '26 14 350 256', 'Drawing of a shopping bag, a receipt and a parcel'],
  library: [Library, '0 0 400 280', 'Drawing of a bookshelf with one book being scanned'],
  school: [School, '0 0 400 280', 'Drawing of a school building with a flag'],
};

const ProjectArt = ({ name }) => {
  const [Drawing, viewBox, label] = art[name];
  return (
    <svg className={`art art-${name}`} viewBox={viewBox} role="img" aria-label={label}>
      <Drawing />
    </svg>
  );
};

export default ProjectArt;
