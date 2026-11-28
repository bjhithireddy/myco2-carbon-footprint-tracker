import './DashboardHeader.css';
import { IconGlyph } from './Illustrations';

export default function DashboardHeader({
  eyebrow,
  greeting,
  subtitle,
  unreadCount = 0,
  onOpenNotifications,
  onOpenProfile,
}) {
  return (
    <div className="dashboard-header">
      <div className="dashboard-header__top">
        <button
          type="button"
          className="dashboard-header__brand"
          onClick={onOpenProfile}
          title="Switch chapter or view profile"
        >
          <IconGlyph name="leaf-header" size={20} />
          <span className="dashboard-header__wordmark">MyCo2</span>
        </button>

        <button
          type="button"
          className="dashboard-header__bell"
          onClick={onOpenNotifications}
          aria-label="Open notifications"
        >
          <IconGlyph name="bell" size={18} />
          {unreadCount > 0 && (
            <span className="dashboard-header__bell-dot" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="dashboard-header__eyebrow">{eyebrow}</p>
      <h1 className="dashboard-header__greeting">{greeting}</h1>
      <p className="dashboard-header__subtitle">{subtitle}</p>
    </div>
  );
}
