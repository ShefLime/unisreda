import s from './styles.module.css';
export type TIllustrationScene =
  'documents' | 'columns' | 'curve' | 'geometry' | 'dialogue' | 'globe' | 'study';
export const SceneIllustration = ({
  scene,
  tone = 'accent',
  compact = false,
}: {
  scene: TIllustrationScene;
  tone?: 'accent' | 'positive' | 'warning';
  compact?: boolean;
}) => (
  <div
    className={[s.sceneIllustration, compact ? s.sceneCompact : ''].join(' ')}
    data-tone={tone}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 720 270"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {scene === 'documents' ? (
        <>
          <path
            className={s.scenePaper}
            d="M164 42h160l34 34v166H164zM324 42v34h34M366 26h160l34 34v166H366zM526 26v34h34"
          />
          <path
            opacity=".35"
            d="M192 90h100m-100 25h136m-136 50h118m-118 25h90M394 74h102m-102 25h134m-134 25h112m-112 50h134"
          />
          <path strokeWidth="4" d="M192 140h136M394 149h134" />
          <path d="m555 217 40-86 14 7-40 86-16 10z" />
          <circle cx="94" cy="162" r="34" opacity=".2" />
          <path d="M86 150h16m-16 12h16m-16 12h10" />
        </>
      ) : scene === 'columns' ? (
        <>
          <path
            className={s.scenePaper}
            d="m180 86 180-64 180 64zM164 224h392v20H164zM180 86h360v24H180z"
          />
          {[208, 292, 376, 460].map((x) => (
            <g key={x}>
              <path className={s.scenePaper} d={`M${x} 110h42v114h-42z`} />
              <path opacity=".3" d={`M${x + 14} 126v82m14-82v82`} />
            </g>
          ))}
          <path opacity=".3" d="M88 224h48m448 0h48M104 198h20m472 0h20" />
        </>
      ) : scene === 'curve' ? (
        <>
          <path
            opacity=".2"
            d="M110 38v194M190 38v194M270 38v194M350 38v194M430 38v194M510 38v194M590 38v194M94 64h526M94 126h526M94 188h526"
          />
          <path d="M90 218h540m-10-6 10 6-10 6M350 242V22m-6 8 6-8 6 8" />
          <path strokeWidth="4" d="M130 34Q350 402 570 34" />
          <path opacity=".5" d="m370 220 164-140" />
          <circle className={s.scenePoint} cx="438" cy="188" r="7" />
        </>
      ) : scene === 'geometry' ? (
        <>
          <circle cx="350" cy="134" r="96" opacity=".35" />
          <circle cx="350" cy="134" r="60" />
          <path className={s.scenePaper} d="m196 208 154-166 174 166z" />
          <path d="M350 42v166m-154 0 154-74 174 74M350 134l86-46" />
          {[196, 350, 524].map((x) => (
            <circle className={s.scenePoint} key={x} cx={x} cy={x === 350 ? 42 : 208} r="6" />
          ))}
        </>
      ) : scene === 'dialogue' ? (
        <>
          <path
            className={s.scenePaper}
            d="M114 38h294v112H190l-42 32v-32h-34zM346 118h266v100H422l-36 28v-28h-40z"
          />
          <path opacity=".35" d="M146 74h214m-214 28h160M378 154h190m-190 28h134" />
          <circle cx="80" cy="218" r="16" opacity=".25" />
          <circle cx="646" cy="68" r="24" opacity=".25" />
        </>
      ) : scene === 'globe' ? (
        <>
          <circle className={s.scenePaper} cx="328" cy="136" r="100" />
          <ellipse cx="328" cy="136" rx="44" ry="100" />
          <path d="M228 136h200m-188-48h176m-176 96h176" />
          <path strokeWidth="3" d="m456 68 142-32-76 118-10-62-56-24zM512 92l86-56" />
          <path opacity=".3" strokeDasharray="8 10" d="M512 178c-4 70-160 92-202 49" />
        </>
      ) : (
        <>
          <path
            className={s.scenePaper}
            d="M126 202V84h224v118zM108 202h260l-20 20H128zM420 48h144v166H420z"
          />
          <path
            opacity=".35"
            d="M150 112h120m-120 22h164m-164 22h100M444 80h96m-96 26h72m-72 54h96"
          />
          <path d="m444 132 8 8 18-20M392 224h218M584 196l36-82 14 6-36 82-18 12z" />
          <path className={s.scenePaper} d="M44 156h52v42H44zM96 164h14v24H96" />
        </>
      )}
    </svg>
  </div>
);
