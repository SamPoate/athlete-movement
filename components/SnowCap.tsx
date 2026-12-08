import Image, { StaticImageData } from 'next/image';
import cn from 'classnames';
import { useTypedSelector } from '@redux/store';
import snowCap1 from '@image/snow-cap-1.png';
import snowCap2 from '@image/snow-cap-2.png';
import snowCap3 from '@image/snow-cap-3.png';

interface Cap {
  src: StaticImageData;
  width: number;
  className: string;
}

// Snow settled on the top edge of a workout card, varied from card to card.
// The flat top of each image sits just above the card's edge and the drips hang into its top padding,
// placed in the gap between the name and the moves or out to the right where the text rarely reaches.
const workoutCaps: Cap[] = [
  { src: snowCap2, width: 80, className: '-top-3.5 right-6' },
  { src: snowCap3, width: 104, className: '-top-3.5 left-[27%]' },
  { src: snowCap1, width: 260, className: '-top-4 right-[12%]' }
];

// Class tiles clip their corners, so their snow sits inside the top edge, in the corners clear of the name.
const tileCaps: Cap[] = [
  { src: snowCap3, width: 100, className: 'top-0 left-0' },
  { src: snowCap2, width: 80, className: 'top-0 right-0' }
];

// Every other tile mirrors its snow so the grid doesn't look stamped.
const mirroredTileCaps: Cap[] = [
  { src: snowCap2, width: 80, className: 'top-0 left-0 -scale-x-100' },
  { src: snowCap3, width: 100, className: 'top-0 right-0 -scale-x-100' }
];

interface SnowCapProps {
  index?: number;
  variant?: 'workout' | 'tile';
}

export const SnowCap: React.FC<SnowCapProps> = ({ index = 0, variant = 'workout' }) => {
  const theme = useTypedSelector(state => state.app.theme);

  if (theme !== 'christmas') return null;

  const caps =
    variant === 'tile'
      ? index % 2
        ? mirroredTileCaps
        : tileCaps
      : [workoutCaps[index % workoutCaps.length]];

  return (
    <>
      {caps.map(cap => (
        <Image
          key={cap.className}
          src={cap.src}
          alt=''
          aria-hidden
          width={cap.width}
          style={{ height: 'auto' }}
          className={cn('absolute z-10 pointer-events-none select-none', cap.className)}
        />
      ))}
    </>
  );
};

export default SnowCap;
