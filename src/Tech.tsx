import { iconFor } from './data';
export function Logo({ name }: { name: string }) {
  const i = iconFor(name);
  return i ? <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={i.path} /></svg> : null;
}
export const Tech = ({ name, on }: { name: string; on?: boolean }) => <li className={on ? 'tech on' : 'tech'}><Logo name={name} />{name}</li>;
