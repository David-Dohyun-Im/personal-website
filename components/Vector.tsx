import { FEATURES } from '@/lib/features';

/** X = [the seven features], Y = [the result], written as an input vector and an output. */
export default function Vector({ y }: { y: string }) {
  return (
    <figure className="vector">
      <span>X&nbsp;=</span>
      <ul>{FEATURES.map(f => <li key={f}>{f.toLowerCase()}</li>)}</ul>
      <i aria-hidden="true" />
      <span>Y&nbsp;=</span>
      <ul className="out"><li>{y}</li></ul>
    </figure>
  );
}
