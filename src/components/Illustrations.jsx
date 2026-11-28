import './Illustrations.css';

import planetSun from '../assets/figma/planet-sun.svg';
import planetBotanicals from '../assets/figma/planet-botanicals.svg';
import planetLimbs from '../assets/figma/planet-limbs.svg';
import planetGlobe from '../assets/figma/planet-globe.svg';
import planetContinents from '../assets/figma/planet-continents.svg';
import planetContinentsMask from '../assets/figma/planet-continents-mask.svg';
import planetOutline from '../assets/figma/planet-outline.svg';
import planetFace from '../assets/figma/planet-face.svg';
import planetGrain from '../assets/figma/planet-grain.svg';
import planetSparkles from '../assets/figma/planet-sparkles.svg';

import chapterPlanet from '../assets/figma/chapter-planet.svg';
import chapterCampus from '../assets/figma/chapter-campus.svg';
import chapterWork from '../assets/figma/chapter-work.svg';
import chapterHome from '../assets/figma/chapter-home.svg';

import dropIcon from '../assets/figma/drop.svg';
import dropEverydayIcon from '../assets/figma/drop-everyday.svg';
import bikeIcon from '../assets/figma/bike.svg';
import boltIcon from '../assets/figma/bolt.svg';
import boltEverydayIcon from '../assets/figma/bolt-everyday.svg';
import foodIcon from '../assets/figma/food.svg';
import bagIcon from '../assets/figma/bag.svg';
import carIcon from '../assets/figma/car.svg';
import planeIcon from '../assets/figma/plane.svg';
import walletIcon from '../assets/figma/wallet.svg';
import starIcon from '../assets/figma/star.svg';
import leafHeaderIcon from '../assets/figma/leaf-header.svg';
import leafBrandIcon from '../assets/figma/leaf-brand.svg';
import leafSmallIcon from '../assets/figma/leaf-small.svg';
import leafDonutIcon from '../assets/figma/leaf-donut.svg';
import bellIcon from '../assets/figma/bell.svg';
import checkWhiteIcon from '../assets/figma/check-white.svg';
import checkEverydayIcon from '../assets/figma/check-everyday.svg';
import chevronRightIcon from '../assets/figma/chevron-right.svg';
import arrowRightDarkIcon from '../assets/figma/arrow-right-dark.svg';
import arrowForwardIcon from '../assets/figma/arrow-forward.svg';
import arrowBackIcon from '../assets/figma/arrow-back.svg';

export function PlanetIllustration({ variant = 'welcome', className = '' }) {
  return (
    <div
      className={`planet-illus planet-illus--${variant} ${className}`}
      aria-hidden="true"
    >
      <div className="planet-illus__layer planet-illus__sun">
        <img src={planetSun} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__botanicals">
        <img src={planetBotanicals} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__limbs">
        <img src={planetLimbs} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__globe">
        <img src={planetGlobe} alt="" />
      </div>
      <div
        className="planet-illus__layer planet-illus__continents"
        style={{
          WebkitMaskImage: `url("${planetContinentsMask}")`,
          maskImage: `url("${planetContinentsMask}")`,
        }}
      >
        <img src={planetContinents} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__globe">
        <img src={planetOutline} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__face">
        <img src={planetFace} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__grain">
        <img src={planetGrain} alt="" />
      </div>
      <div className="planet-illus__layer planet-illus__sparkles">
        <img src={planetSparkles} alt="" />
      </div>
    </div>
  );
}

export function ChapterIllustration({
  index = 0,
  width = 70,
  height = 78.75,
  className = '',
}) {
  return (
    <div
      className={`chapter-illus-window ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
      aria-hidden="true"
    >
      <div
        className="chapter-illus-strip"
        style={{
          width: `${width * 4}px`,
          left: `${-(index * width)}px`,
        }}
      >
        <div className="chapter-illus__slot chapter-illus__slot--planet">
          <img src={chapterPlanet} alt="" />
        </div>
        <div className="chapter-illus__slot chapter-illus__slot--campus">
          <img src={chapterCampus} alt="" />
        </div>
        <div className="chapter-illus__slot chapter-illus__slot--work">
          <img src={chapterWork} alt="" />
        </div>
        <div className="chapter-illus__slot chapter-illus__slot--home">
          <img src={chapterHome} alt="" />
        </div>
      </div>
    </div>
  );
}

const ICON_MAP = {
  drop: dropIcon,
  'drop-everyday': dropEverydayIcon,
  bike: bikeIcon,
  bolt: boltIcon,
  'bolt-everyday': boltEverydayIcon,
  food: foodIcon,
  bag: bagIcon,
  car: carIcon,
  plane: planeIcon,
  wallet: walletIcon,
  star: starIcon,
  'leaf-header': leafHeaderIcon,
  'leaf-brand': leafBrandIcon,
  'leaf-small': leafSmallIcon,
  'leaf-donut': leafDonutIcon,
  bell: bellIcon,
  'check-white': checkWhiteIcon,
  'check-everyday': checkEverydayIcon,
  'chevron-right': chevronRightIcon,
  'arrow-right-dark': arrowRightDarkIcon,
  'arrow-forward': arrowForwardIcon,
  'arrow-back': arrowBackIcon,
};

export function IconGlyph({ name, size = 22, className = '' }) {
  const src = ICON_MAP[name];
  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={className}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        flexShrink: 0,
      }}
    />
  );
}
