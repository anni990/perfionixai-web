import Spline from '@splinetool/react-spline';

export function SplineScene({ scene, className }: { scene: string; className?: string }) {
  return (
    <Spline scene={scene} className={className} />
  );
}
