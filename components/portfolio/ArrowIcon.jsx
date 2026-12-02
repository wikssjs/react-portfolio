import s from '../../styles/ArrowIcon.module.css';

const paths = {
  upRight: 'M5 19 19 5M5 5h14v14',
  down: 'M12 4v16M5 13l7 7 7-7',
  left: 'M20 12H4m7-7-7 7 7 7',
};

export default function ArrowIcon({ direction = 'upRight' }) {
  return <svg className={s.icon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
    width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={paths[direction]} />
  </svg>;
}
