import React from 'react';
import type { AlgerianSongbird } from '../utils/algerianSongbirds';

interface BirdPlatePalette {
  skyTop: string;
  skyBottom: string;
  habitat: 'forest' | 'alpine' | 'desert' | 'marsh' | 'meadow';
  crown: string;
  back: string;
  wing: string;
  wingbar?: string;
  breast: string;
  belly: string;
  throat?: string;
  eyebrow?: string;
  eyeRing?: string;
  cheek?: string;
  tail: string;
  bill: string;
  billStyle?: 'conical' | 'slender' | 'heavy' | 'crossed' | 'curved' | 'hooked';
  crest?: boolean;
  cockedTail?: boolean;
  forkedTail?: boolean;
  spottedBreast?: boolean;
  breastStripe?: string;
  napePatch?: string;
  rumpColor?: string;
}

const DEFAULT_PALETTE: BirdPlatePalette = {
  skyTop: '#ECE7DC',
  skyBottom: '#DFD7C8',
  habitat: 'forest',
  crown: '#5E5649',
  back: '#746A5B',
  wing: '#463F36',
  wingbar: '#DDD5C5',
  breast: '#D9D0C1',
  belly: '#EAE4D8',
  tail: '#3D372F',
  bill: '#4F4941',
  billStyle: 'slender',
};

const BIRD_PLATES: Record<string, BirdPlatePalette> = {
  siskin: {
    skyTop: '#EAECE1',
    skyBottom: '#D6DEC8',
    habitat: 'forest',
    crown: '#1E211D',
    back: '#7D9242',
    wing: '#222620',
    wingbar: '#E8CC3A',
    breast: '#E9D34E',
    belly: '#F4F1DF',
    throat: '#222620',
    eyebrow: '#D9C84B',
    tail: '#262A24',
    bill: '#6E685D',
    billStyle: 'conical',
    rumpColor: '#DFCC3B',
  },
  trumpeter_finch: {
    skyTop: '#F4EAE0',
    skyBottom: '#E6D4C0',
    habitat: 'desert',
    crown: '#A89B8F',
    back: '#A98A7A',
    wing: '#7A6358',
    wingbar: '#E2908C',
    breast: '#D9948E',
    belly: '#EFE2DA',
    tail: '#6A564D',
    bill: '#DE5C4A',
    billStyle: 'heavy',
    rumpColor: '#DC8A86',
  },
  hawfinch: {
    skyTop: '#ECE9DF',
    skyBottom: '#D7D2C3',
    habitat: 'forest',
    crown: '#8E5938',
    back: '#6E452B',
    wing: '#1F232A',
    wingbar: '#F2EFEA',
    breast: '#BA9B86',
    belly: '#DFCFC3',
    throat: '#1B1C1E',
    napePatch: '#9DA1A5',
    tail: '#252830',
    bill: '#4D5C6E',
    billStyle: 'heavy',
  },
  crossbill: {
    skyTop: '#E5ECE6',
    skyBottom: '#CCD7CE',
    habitat: 'alpine',
    crown: '#B94734',
    back: '#A83F2E',
    wing: '#4A3B34',
    breast: '#C7533C',
    belly: '#B75D49',
    tail: '#3F332E',
    bill: '#62584D',
    billStyle: 'crossed',
    rumpColor: '#C84E37',
  },
  crested_lark: {
    skyTop: '#F3EEE4',
    skyBottom: '#E3DAC7',
    habitat: 'meadow',
    crown: '#8C755A',
    back: '#8F785D',
    wing: '#695742',
    wingbar: '#C6B49B',
    breast: '#DFD2BC',
    belly: '#EDE5D7',
    eyebrow: '#EDE3D0',
    tail: '#5A4A39',
    bill: '#7E6E5B',
    billStyle: 'slender',
    crest: true,
    spottedBreast: true,
  },
  thekla_lark: {
    skyTop: '#F1ECE2',
    skyBottom: '#DED6C6',
    habitat: 'desert',
    crown: '#7F705D',
    back: '#7D6E5B',
    wing: '#5E5142',
    breast: '#DAD0BE',
    belly: '#ECE5D8',
    eyebrow: '#E8DFCF',
    tail: '#4E4337',
    bill: '#6E6254',
    billStyle: 'slender',
    crest: true,
    spottedBreast: true,
  },
  woodlark: {
    skyTop: '#ECEAD9',
    skyBottom: '#D6D2BC',
    habitat: 'alpine',
    crown: '#735B44',
    back: '#79624A',
    wing: '#564534',
    wingbar: '#EFECE3',
    breast: '#DED3C0',
    belly: '#EDE6D9',
    eyebrow: '#F5F0E3',
    tail: '#4F4032',
    bill: '#766654',
    billStyle: 'slender',
    crest: true,
    spottedBreast: true,
  },
  skylark: {
    skyTop: '#EDF0EC',
    skyBottom: '#D9DFD6',
    habitat: 'meadow',
    crown: '#846D53',
    back: '#7E684E',
    wing: '#5D4C38',
    wingbar: '#E5DCCB',
    breast: '#DED3C0',
    belly: '#F1ECE0',
    eyebrow: '#EFE8DA',
    tail: '#4D3F30',
    bill: '#746657',
    billStyle: 'slender',
    crest: true,
    spottedBreast: true,
  },
  hoopoe_lark: {
    skyTop: '#F5EDE1',
    skyBottom: '#E7D8C3',
    habitat: 'desert',
    crown: '#C2AC8E',
    back: '#C9B395',
    wing: '#262422',
    wingbar: '#F5F2EB',
    breast: '#E8DCC9',
    belly: '#F4EDE0',
    eyebrow: '#F5EFE3',
    tail: '#2B2825',
    bill: '#5B5248',
    billStyle: 'curved',
  },
  robin: {
    skyTop: '#E7ECE4',
    skyBottom: '#D2DBD0',
    habitat: 'forest',
    crown: '#6B604C',
    back: '#6A5F4B',
    wing: '#584E3E',
    breast: '#D65F28',
    belly: '#EFECE4',
    throat: '#DC632A',
    tail: '#584E3E',
    bill: '#3B3630',
    billStyle: 'slender',
  },
  black_redstart: {
    skyTop: '#E8EBF0',
    skyBottom: '#D4D9E2',
    habitat: 'alpine',
    crown: '#30343A',
    back: '#34383F',
    wing: '#272A30',
    wingbar: '#F1F2F4',
    breast: '#2A2D33',
    belly: '#4A4E55',
    throat: '#1E2025',
    tail: '#C45324',
    bill: '#252629',
    billStyle: 'slender',
    rumpColor: '#C45324',
  },
  stonechat: {
    skyTop: '#EFECE4',
    skyBottom: '#DCD7CA',
    habitat: 'meadow',
    crown: '#1E2022',
    back: '#3D3731',
    wing: '#2B2723',
    wingbar: '#F5F3EE',
    breast: '#C46331',
    belly: '#EADBC9',
    throat: '#1C1D1F',
    cheek: '#F5F3EE',
    tail: '#242220',
    bill: '#242424',
    billStyle: 'slender',
  },
  black_wheatear: {
    skyTop: '#F1EAE0',
    skyBottom: '#DFD2C1',
    habitat: 'desert',
    crown: '#1B1C1E',
    back: '#1F2023',
    wing: '#161719',
    breast: '#1E1F22',
    belly: '#232428',
    tail: '#F7F5F0',
    bill: '#1A1A1A',
    billStyle: 'slender',
    rumpColor: '#F7F5F0',
  },
  song_thrush: {
    skyTop: '#EAECE4',
    skyBottom: '#D5D9CC',
    habitat: 'forest',
    crown: '#715D47',
    back: '#6E5A44',
    wing: '#5A4937',
    breast: '#EDE2CE',
    belly: '#F4EFE4',
    tail: '#5A4937',
    bill: '#594D41',
    billStyle: 'slender',
    spottedBreast: true,
  },
  mistle_thrush: {
    skyTop: '#E8ECEA',
    skyBottom: '#D2D9D5',
    habitat: 'alpine',
    crown: '#7F7568',
    back: '#7D7366',
    wing: '#62594E',
    wingbar: '#DDD8CE',
    breast: '#F2EEE6',
    belly: '#F7F4EE',
    tail: '#62594E',
    bill: '#5A5045',
    billStyle: 'slender',
    spottedBreast: true,
  },
  blackcap: {
    skyTop: '#E9EDE6',
    skyBottom: '#D3DBD0',
    habitat: 'forest',
    crown: '#1D1F21',
    back: '#7B7E74',
    wing: '#63665D',
    breast: '#B9BCB4',
    belly: '#DEE0D9',
    throat: '#B5B8B0',
    tail: '#5E6159',
    bill: '#434542',
    billStyle: 'slender',
  },
  sardinian_warbler: {
    skyTop: '#EFECE3',
    skyBottom: '#DCD7C8',
    habitat: 'meadow',
    crown: '#1C1D20',
    back: '#5E646C',
    wing: '#494E54',
    breast: '#E3E2DF',
    belly: '#F2F1EE',
    throat: '#F7F7F5',
    eyeRing: '#D94330',
    tail: '#363A3F',
    bill: '#3B3D40',
    billStyle: 'slender',
  },
  tristrams_warbler: {
    skyTop: '#F3ECE2',
    skyBottom: '#E1D4C3',
    habitat: 'desert',
    crown: '#6B6D70',
    back: '#7D766D',
    wing: '#8C5E44',
    breast: '#E4CBBF',
    belly: '#F0E3DA',
    eyeRing: '#F4F1EA',
    tail: '#454341',
    bill: '#544C45',
    billStyle: 'slender',
  },
  chiffchaff: {
    skyTop: '#E9EFE4',
    skyBottom: '#D2DEC9',
    habitat: 'forest',
    crown: '#6D7350',
    back: '#6B724E',
    wing: '#575D3F',
    breast: '#DFDFC9',
    belly: '#F0EFE3',
    eyebrow: '#EAE8C5',
    tail: '#53583D',
    bill: '#3D3B35',
    billStyle: 'slender',
  },
  great_reed_warbler: {
    skyTop: '#E7EFEF',
    skyBottom: '#CDE0DF',
    habitat: 'marsh',
    crown: '#7F684C',
    back: '#876F52',
    wing: '#6A563E',
    breast: '#E9DFC9',
    belly: '#F3ECDD',
    eyebrow: '#F5EFE1',
    tail: '#67533B',
    bill: '#6E5B45',
    billStyle: 'slender',
  },
  zitting_cisticola: {
    skyTop: '#EDF0E5',
    skyBottom: '#D7DFC9',
    habitat: 'marsh',
    crown: '#8E6D47',
    back: '#94724B',
    wing: '#6C5235',
    breast: '#EDE5D2',
    belly: '#F6F1E5',
    eyebrow: '#F5EFE0',
    tail: '#3D3327',
    bill: '#6E5B45',
    billStyle: 'slender',
  },
  great_tit: {
    skyTop: '#E8ECE4',
    skyBottom: '#D3DBD0',
    habitat: 'forest',
    crown: '#1B1E21',
    back: '#788E42',
    wing: '#53626C',
    wingbar: '#F2F4F2',
    breast: '#E5CA38',
    belly: '#E5CA38',
    throat: '#1B1E21',
    cheek: '#F5F6F3',
    breastStripe: '#1B1E21',
    tail: '#444F57',
    bill: '#252729',
    billStyle: 'slender',
  },
  african_blue_tit: {
    skyTop: '#E8ECE5',
    skyBottom: '#D2DACF',
    habitat: 'forest',
    crown: '#234C8A',
    back: '#4C647E',
    wing: '#2F558B',
    wingbar: '#EFF3F7',
    breast: '#ECCD3B',
    belly: '#ECCD3B',
    throat: '#1D2532',
    cheek: '#F6F7F4',
    eyebrow: '#F6F7F4',
    tail: '#2E4C7A',
    bill: '#2D333C',
    billStyle: 'slender',
  },
  coal_tit: {
    skyTop: '#E6ECE8',
    skyBottom: '#CFD8D2',
    habitat: 'alpine',
    crown: '#1E2023',
    back: '#6A716A',
    wing: '#4F5550',
    wingbar: '#F2F4F1',
    breast: '#DDD6C7',
    belly: '#EAE4D8',
    throat: '#1E2023',
    cheek: '#F4F5F2',
    napePatch: '#F4F5F2',
    tail: '#494F4A',
    bill: '#252729',
    billStyle: 'slender',
  },
  house_sparrow: {
    skyTop: '#F0ECE3',
    skyBottom: '#DDD7C9',
    habitat: 'meadow',
    crown: '#697075',
    back: '#855A3A',
    wing: '#69452B',
    wingbar: '#EFECE3',
    breast: '#D6D4CF',
    belly: '#E6E4DF',
    throat: '#1F2124',
    cheek: '#EAE8E2',
    napePatch: '#804128',
    tail: '#53453B',
    bill: '#363532',
    billStyle: 'conical',
  },
  spanish_sparrow: {
    skyTop: '#EFECE2',
    skyBottom: '#DBD5C6',
    habitat: 'meadow',
    crown: '#7F3B24',
    back: '#624A36',
    wing: '#4C3929',
    wingbar: '#F0EBE0',
    breast: '#E4E2DC',
    belly: '#F1EFEA',
    throat: '#1B1C1E',
    cheek: '#F5F4F0',
    spottedBreast: true,
    tail: '#493A2E',
    bill: '#32312E',
    billStyle: 'conical',
  },
  desert_sparrow: {
    skyTop: '#F6EFE3',
    skyBottom: '#EADBC5',
    habitat: 'desert',
    crown: '#D3C0A2',
    back: '#D8C6A8',
    wing: '#8C7B63',
    wingbar: '#F4EDE0',
    breast: '#EFE6D8',
    belly: '#F7F2E8',
    throat: '#242220',
    cheek: '#F6F1E7',
    tail: '#6E5F4D',
    bill: '#595045',
    billStyle: 'conical',
  },
  rock_bunting: {
    skyTop: '#EDEAE3',
    skyBottom: '#D8D3C7',
    habitat: 'alpine',
    crown: '#8E969E',
    back: '#8B5939',
    wing: '#6A442B',
    wingbar: '#E5DDD0',
    breast: '#BD7145',
    belly: '#D48C61',
    cheek: '#9DA4AC',
    eyebrow: '#E8ECEF',
    tail: '#5A4234',
    bill: '#6B727A',
    billStyle: 'conical',
    rumpColor: '#B86238',
  },
  corn_bunting: {
    skyTop: '#F0EDE2',
    skyBottom: '#DCD7C6',
    habitat: 'meadow',
    crown: '#7E6E58',
    back: '#7C6C56',
    wing: '#5E513F',
    breast: '#DFD6C3',
    belly: '#EDE6D8',
    tail: '#5A4D3C',
    bill: '#B89E74',
    billStyle: 'heavy',
    spottedBreast: true,
  },
  cirl_bunting: {
    skyTop: '#ECEEE3',
    skyBottom: '#D7DBC9',
    habitat: 'meadow',
    crown: '#5E6B47',
    back: '#7D5438',
    wing: '#5D3E28',
    breast: '#E3CB49',
    belly: '#ECDA68',
    throat: '#222421',
    eyebrow: '#E9D34E',
    cheek: '#282B26',
    tail: '#4D473B',
    bill: '#5A5D58',
    billStyle: 'conical',
    rumpColor: '#67744B',
  },
  white_wagtail: {
    skyTop: '#E9EEF1',
    skyBottom: '#D2DCE2',
    habitat: 'marsh',
    crown: '#1C1E22',
    back: '#7B828A',
    wing: '#2E3238',
    wingbar: '#F2F4F6',
    breast: '#F4F5F6',
    belly: '#F7F8F9',
    throat: '#1B1D20',
    cheek: '#F7F8F9',
    tail: '#1C1E22',
    bill: '#25272B',
    billStyle: 'slender',
  },
  grey_wagtail: {
    skyTop: '#E7EEF0',
    skyBottom: '#CFE0E4',
    habitat: 'marsh',
    crown: '#636D77',
    back: '#646F79',
    wing: '#373D44',
    wingbar: '#E5E9EC',
    breast: '#ECCF33',
    belly: '#F1D94B',
    throat: '#22252A',
    eyebrow: '#F4F6F7',
    tail: '#26292E',
    bill: '#2D3035',
    billStyle: 'slender',
    rumpColor: '#C5C632',
  },
  eurasian_wren: {
    skyTop: '#EAECE3',
    skyBottom: '#D3D9C9',
    habitat: 'forest',
    crown: '#784C2E',
    back: '#855331',
    wing: '#694025',
    breast: '#C7A98B',
    belly: '#D8BE9F',
    eyebrow: '#E5D5C0',
    tail: '#7A4A2B',
    bill: '#594638',
    billStyle: 'slender',
    cockedTail: true,
  },
  spotless_starling: {
    skyTop: '#ECEAE6',
    skyBottom: '#D8D4CC',
    habitat: 'meadow',
    crown: '#23202A',
    back: '#282430',
    wing: '#1D1B24',
    breast: '#27232F',
    belly: '#2C2835',
    tail: '#1C1A22',
    bill: '#E2BA32',
    billStyle: 'slender',
  },
  golden_oriole: {
    skyTop: '#EAEFE2',
    skyBottom: '#D2DEC3',
    habitat: 'forest',
    crown: '#EBC328',
    back: '#E5BD24',
    wing: '#1D1E22',
    wingbar: '#EBC328',
    breast: '#F0CA31',
    belly: '#F2CF3B',
    tail: '#1D1E22',
    bill: '#C55B54',
    billStyle: 'slender',
  },
  woodchat_shrike: {
    skyTop: '#F0ECE3',
    skyBottom: '#DDD5C6',
    habitat: 'meadow',
    crown: '#9E4025',
    back: '#26272B',
    wing: '#1D1E22',
    wingbar: '#F5F4F0',
    breast: '#F5F3EE',
    belly: '#F8F7F4',
    napePatch: '#9E4025',
    cheek: '#1B1C1E',
    tail: '#1C1D20',
    bill: '#2A2C30',
    billStyle: 'hooked',
    rumpColor: '#F2F0EA',
  },
  barn_swallow: {
    skyTop: '#E9EEF2',
    skyBottom: '#D1DCE5',
    habitat: 'meadow',
    crown: '#223352',
    back: '#1F2F4C',
    wing: '#1B2840',
    breast: '#F2ECE2',
    belly: '#F7F3EA',
    throat: '#9B3826',
    breastStripe: '#1F2F4C',
    tail: '#1B2840',
    bill: '#23262C',
    billStyle: 'slender',
    forkedTail: true,
  },
};

export const BirdSpecimenVisual: React.FC<{
  bird: AlgerianSongbird;
  className?: string;
  compact?: boolean;
}> = ({ bird, className = 'aspect-[4/3] w-full', compact = false }) => {
  if (bird.imageUrl) {
    return (
      <img
        src={bird.imageUrl}
        alt={bird.ar}
        referrerPolicy="no-referrer"
        className={`${className} object-cover`}
      />
    );
  }

  const p = BIRD_PLATES[bird.key] || DEFAULT_PALETTE;
  const gradId = `sky-${bird.key}`;
  const isDesert = p.habitat === 'desert';
  const isMarsh = p.habitat === 'marsh';

  return (
    <div
      className={`${className} relative overflow-hidden bg-[#F1ECE2]`}
      aria-label={bird.ar}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        role="img"
        aria-label={bird.ar}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="100%" stopColor={p.skyBottom} />
          </linearGradient>
        </defs>

        {/* Soft Field-Guide Background Wash */}
        <rect width="400" height="300" fill={`url(#${gradId})`} />

        {/* Subtle Distant Habitat Silhouette */}
        {isDesert ? (
          <path
            d="M0 245 Q90 218 190 236 T400 226 L400 300 L0 300 Z"
            fill="#C7B299"
            opacity="0.35"
          />
        ) : isMarsh ? (
          <g opacity="0.28" stroke="#536E5E" strokeWidth="3" fill="none">
            <path d="M55 300 Q62 210 74 120" />
            <path d="M78 300 Q80 220 90 150" />
            <path d="M335 300 Q328 215 316 135" />
          </g>
        ) : (
          <g opacity="0.24" fill="#6F7D69">
            <ellipse cx="75" cy="70" rx="52" ry="34" />
            <ellipse cx="330" cy="85" rx="60" ry="38" />
          </g>
        )}

        {/* Perch Branch or Desert Stone */}
        {isDesert ? (
          <path
            d="M45 258 L145 224 L268 232 L355 268 L355 300 L45 300 Z"
            fill="#9B8773"
            opacity="0.72"
          />
        ) : (
          <g>
            <path
              d="M32 238 Q165 212 368 184"
              stroke="#5E4A36"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M275 198 Q312 174 342 152"
              stroke="#5E4A36"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse cx="342" cy="147" rx="14" ry="6" transform="rotate(-25 342 147)" fill="#627B52" />
            <ellipse cx="316" cy="167" rx="12" ry="5" transform="rotate(-55 316 167)" fill="#6E895D" />
            <ellipse cx="72" cy="233" rx="13" ry="5" transform="rotate(20 72 233)" fill="#627B52" />
          </g>
        )}

        {/* Legs */}
        <g stroke="#4B433B" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M188 188 L181 217 M181 217 L170 220 M181 217 L193 220" />
          <path d="M210 185 L206 213 M206 213 L195 216 M206 213 L218 216" />
        </g>

        {/* Tail */}
        {p.cockedTail ? (
          <path d="M126 152 L84 106 L102 100 L142 142 Z" fill={p.tail} />
        ) : p.forkedTail ? (
          <g fill={p.tail}>
            <path d="M128 160 L54 198 L122 174 Z" />
            <path d="M124 152 L60 174 L120 164 Z" />
          </g>
        ) : (
          <path d="M132 158 L64 185 L72 197 L142 173 Z" fill={p.tail} />
        )}

        {/* Rump highlight if any */}
        {p.rumpColor && (
          <ellipse cx="136" cy="158" rx="14" ry="8" fill={p.rumpColor} />
        )}

        {/* Bird Body & Belly */}
        <path
          d="M135 152 C145 120 190 105 225 112 C248 118 256 144 245 168 C230 192 178 198 142 178 C132 172 130 162 135 152 Z"
          fill={p.belly}
        />

        {/* Back & Mantle */}
        <path
          d="M132 154 C146 122 188 106 225 112 C214 134 176 154 132 158 Z"
          fill={p.back}
        />

        {/* Breast Shading */}
        <path
          d="M196 124 C228 118 252 134 244 164 C234 184 205 186 188 176 C182 158 186 138 196 124 Z"
          fill={p.breast}
        />

        {/* Breast spots or central stripe */}
        {p.spottedBreast && (
          <g fill="#42362B" opacity="0.68">
            <circle cx="212" cy="142" r="2.2" />
            <circle cx="224" cy="148" r="2.4" />
            <circle cx="204" cy="154" r="2.2" />
            <circle cx="217" cy="160" r="2.5" />
            <circle cx="230" cy="163" r="2.2" />
            <circle cx="196" cy="166" r="2.1" />
            <circle cx="210" cy="172" r="2.3" />
          </g>
        )}
        {p.breastStripe && (
          <path
            d="M225 130 Q222 162 213 185"
            stroke={p.breastStripe}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Wing & Wingbar */}
        <path
          d="M140 156 C158 134 196 126 218 136 C210 158 178 174 130 172 Z"
          fill={p.wing}
        />
        {p.wingbar && (
          <path
            d="M158 148 Q186 140 206 143"
            stroke={p.wingbar}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Head, Nape, Cheek & Throat */}
        <circle cx="232" cy="108" r="24" fill={p.crown} />
        {p.napePatch && (
          <path d="M208 102 Q204 116 214 126 L224 114 Z" fill={p.napePatch} />
        )}
        {p.cheek && (
          <ellipse cx="233" cy="113" rx="11" ry="8" fill={p.cheek} />
        )}
        {p.throat && (
          <path
            d="M226 118 C236 118 248 122 246 134 C236 138 220 132 222 122 Z"
            fill={p.throat}
          />
        )}

        {/* Crest */}
        {p.crest && (
          <path d="M214 96 L202 74 L232 88 Z" fill={p.crown} />
        )}

        {/* Eyebrow */}
        {p.eyebrow && (
          <path
            d="M217 98 Q232 94 246 101"
            stroke={p.eyebrow}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Eye & Eye Ring */}
        {p.eyeRing && (
          <circle cx="240" cy="103" r="5.5" fill={p.eyeRing} />
        )}
        <circle cx="240" cy="103" r="3.6" fill="#141517" />
        <circle cx="241.3" cy="101.8" r="1.1" fill="#FFFFFF" />

        {/* Bill Variations */}
        {p.billStyle === 'heavy' ? (
          <path d="M251 100 L276 108 L250 116 Z" fill={p.bill} />
        ) : p.billStyle === 'conical' ? (
          <path d="M252 102 L271 108 L251 114 Z" fill={p.bill} />
        ) : p.billStyle === 'crossed' ? (
          <g fill={p.bill}>
            <path d="M251 102 L273 111 L252 108 Z" />
            <path d="M251 114 L272 104 L252 109 Z" />
          </g>
        ) : p.billStyle === 'curved' ? (
          <path
            d="M252 104 Q269 106 279 115 Q265 112 252 111 Z"
            fill={p.bill}
          />
        ) : p.billStyle === 'hooked' ? (
          <path
            d="M252 102 L273 106 L273 112 L269 110 L252 112 Z"
            fill={p.bill}
          />
        ) : (
          <path d="M252 104 L275 108 L252 112 Z" fill={p.bill} />
        )}
      </svg>

      {!compact && (
        <span className="pointer-events-none absolute bottom-2 left-2.5 font-mono text-[10px] font-medium tracking-wide text-[#4E544E]/80">
          {bird.code} · لوحة تعريفية
        </span>
      )}
    </div>
  );
};
