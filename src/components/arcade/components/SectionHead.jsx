import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';

/* Row / section heading: neon icon chip, title, optional count and right-hand actions. */
export default function SectionHead({ id, icon, title, meta, children }) {
  return (
    <div className="ar-sh">
      <h2 className="ar-sh-t" id={id}>
        {icon ? <span className="ar-sh-i"><ArcadeIcon name={icon} /></span> : null}
        <span>{title}</span>
        {meta ? <small className="ar-sh-m">{meta}</small> : null}
      </h2>
      {children ? <div className="ar-sh-a">{children}</div> : null}
    </div>
  );
}
