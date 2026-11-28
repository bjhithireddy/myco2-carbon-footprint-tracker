import deviceConnectivity from '../assets/figma/device-connectivity.svg';

export default function StatusBar() {
  return (
    <header className="status-bar" aria-label="Device status bar">
      <span className="status-time">9:41</span>
      <img
        src={deviceConnectivity}
        alt=""
        aria-hidden="true"
        className="status-connectivity-img"
      />
    </header>
  );
}
