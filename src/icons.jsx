const d = {
  key: "M4 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11 12l8-8M16 7l3 3",
  card: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM3 10h18",
  id: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM7 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 16h6M15 10h3M15 14h3",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  doc: "M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4",
  lock: "M5 14a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM8 11V8a4 4 0 0 1 8 0v3",
  search: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M20 20l-4-4",
  plus: "M12 5v14M5 12h14",
  next: "M9 5l7 7-7 7",
  Home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  Vault: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  Security: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
  Settings:
    "M4 7h9M19 7h1M4 17h1M11 17h9M13.500 7a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M5.500 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
};
export const Icon = ({ n, s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d[n]} />
  </svg>
);
export const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="14" fill="#c00d0d" />
    <path
      transform="translate(20 20) scale(.0185) translate(-775 -747)"
      fill="#fff"
      d="M80 330C80 245 149 171 237 171C345 171 440 290 440 430V1215C440 1302 372 1370 286 1370C180 1370 80 1268 80 1160ZM438 604L960 150C1023 94 1085 67 1170 67H1320C1418 67 1469 128 1469 215C1469 405 1300 630 1130 630L720 645C560 652 487 695 438 808ZM490 783C490 743 545 705 605 705C640 705 680 715 720 733L1335 1006C1425 1047 1470 1122 1470 1210V1240C1470 1350 1390 1427 1285 1427H1165C1085 1427 1037 1398 990 1346L520 830C500 808 490 798 490 783Z"
    />
  </svg>
);
