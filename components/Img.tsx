import Image, { type ImageProps } from 'next/image';
export function Img(props: ImageProps) {
  const local = typeof props.src === 'string' && props.src.startsWith('/api/');
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} unoptimized={local || props.unoptimized} />;
}
