import './BottomNav.css';
import navHome from '../assets/figma/nav-home.svg';
import navChart from '../assets/figma/nav-chart.svg';
import navFlag from '../assets/figma/nav-flag.svg';
import navUser from '../assets/figma/nav-user.svg';

const TAB_ICON_BY_INDEX = [navHome, navChart, navFlag, navUser];

export default function BottomNav({
  tabs,
  activeTab,
  onSelectTab,
  fontSize = 11,
}) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <div className="bottom-nav__items">
        {tabs.map((tab, idx) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              className={`bottom-nav__tab ${isActive ? 'bottom-nav__tab--active' : ''}`}
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="bottom-nav__pill">
                <img
                  src={TAB_ICON_BY_INDEX[idx]}
                  alt=""
                  aria-hidden="true"
                  className="bottom-nav__icon"
                />
              </span>
              <span
                className="bottom-nav__label"
                style={{ fontSize: `${fontSize}px` }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="home-indicator-wrap" aria-hidden="true">
        <div className="home-indicator" />
      </div>
    </nav>
  );
}
