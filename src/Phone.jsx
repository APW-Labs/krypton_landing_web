import { Icon, Logo } from "./icons.jsx";
export default function Phone() {
  return (
    <div className="arch">
      <div
        className="frame"
        role="img"
        aria-label="Illustration of the Krypton encrypted vault home screen"
      >
        <div className="screen">
          <div className="row">
            <Logo />
            <b className="name">Krypton</b>
            <span className="lock">
              <Icon n="lock" s={22} />
            </span>
          </div>
          <div className="search">
            <Icon n="search" s={22} />
            Search your vault
          </div>
          <div className="secure">
            <div className="row">
              <strong>
                Vault is
                <br />
                secure
              </strong>
              <svg width="84" height="84" viewBox="0 0 100 100">
                <path
                  fill="#ffb4a8"
                  d="M50 3c8 0 11 9 18 11s17-2 22 5-1 15 2 22 8 9 8 9-9 9-11 16 2 17-5 22-15-1-22 2-6 8-12 8-8-7-15-9-18 1-22-5 1-15-2-22-9-8-9-15 9-10 11-17-2-17 5-22 15 1 22-2S42 3 50 3z"
                />
                <path
                  d="M33 51l12 12 23-25"
                  fill="none"
                  stroke="#561e18"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="row">
              <svg
                width="200"
                height="14"
                fill="none"
                strokeWidth="5"
                strokeLinecap="round"
              >
                <path
                  stroke="#ffb4a8"
                  d="M3 7q8-9 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0"
                />
                <path stroke="#c4625a" d="M158 7H197" />
              </svg>
              <small>Locks in 1:56</small>
            </div>
            <div className="chips">
              <span>Fingerprint on</span>
              <span>No screenshots</span>
              <span>Log verified</span>
            </div>
          </div>
          <div className="stats">
            <div>
              <b>1</b>encrypted item
            </div>
            <div>
              <b>7</b>events today
            </div>
          </div>
          <h4>Recent</h4>
          <div className="recent">
            <i>
              <Icon n="card" />
            </i>
            <p>
              test<small>Cards, just now</small>
            </p>
            <Icon n="next" s={20} />
          </div>
          <span className="fab">
            <Icon n="plus" s={30} />
          </span>
          <div className="tabs">
            {["Home", "Vault", "Security", "Settings"].map((t) => (
              <span key={t}>
                <i>
                  <Icon n={t} s={22} />
                </i>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
