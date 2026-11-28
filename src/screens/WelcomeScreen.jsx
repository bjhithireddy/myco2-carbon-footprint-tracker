import { useState } from 'react';
import StatusBar from '../components/StatusBar';
import ActionSheet from '../components/ActionSheet';
import { IconGlyph, PlanetIllustration } from '../components/Illustrations';
import { AGE_GROUPS } from '../data/ageExperiences';
import './WelcomeScreen.css';

export default function WelcomeScreen({
  selectedAgeGroup,
  userName = 'Maya',
  onGetStarted,
  onQuickLogin,
}) {
  const [showLogin, setShowLogin] = useState(false);
  const [loginName, setLoginName] = useState(userName);
  const [loginChapter, setLoginChapter] = useState(selectedAgeGroup || 'campus');

  const handleOpenLogin = () => {
    setLoginName(userName || 'Maya');
    setLoginChapter(selectedAgeGroup || 'campus');
    setShowLogin(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setShowLogin(false);
    onQuickLogin(loginChapter, loginName.trim());
  };

  return (
    <div className="welcome-screen">
      <StatusBar />

      <main className="welcome-story">
        <div className="welcome-brand">
          <IconGlyph name="leaf-brand" size={29} />
          <span className="welcome-brand__name">MyCo2</span>
        </div>

        <div className="welcome-badge">SMALL STEPS. REAL CHANGE.</div>

        <h1 className="welcome-headline">
          A little change
          <br />
          can make a
          <br />
          big difference.
        </h1>

        <div className="welcome-planet-wrap">
          <PlanetIllustration variant="welcome" />
        </div>

        <p className="welcome-subtitle">
          Your everyday choices.
          <br />
          Your little impact. Your planet.
        </p>
      </main>

      <footer className="welcome-actions">
        <button
          type="button"
          className="btn-primary-pill"
          onClick={onGetStarted}
        >
          <span>Get Started</span>
          <span className="btn-primary-pill__icon">
            <IconGlyph name="arrow-forward" size={22} />
          </span>
        </button>

        <button
          type="button"
          className="btn-secondary-pill"
          onClick={handleOpenLogin}
        >
          Login
        </button>

        <p className="welcome-footnote">A lighter footprint starts with you.</p>

        <div className="home-indicator-wrap" aria-hidden="true">
          <div className="home-indicator" />
        </div>
      </footer>

      {showLogin && (
        <ActionSheet
          title="Welcome back"
          onClose={() => setShowLogin(false)}
        >
          <form onSubmit={handleLoginSubmit}>
            <p className="login-sheet__subtitle">
              Pick up right where you left off with your personalized MyCo2 chapter.
            </p>

            <div className="login-sheet__input-group">
              <label className="login-sheet__label" htmlFor="login-name">
                Your name
              </label>
              <input
                id="login-name"
                type="text"
                className="login-sheet__input"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="login-sheet__input-group">
              <span className="login-sheet__label">Saved chapter</span>
              <div className="login-sheet__chapters">
                {AGE_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    className={`login-sheet__chapter-btn ${
                      loginChapter === group.id
                        ? 'login-sheet__chapter-btn--selected'
                        : ''
                    }`}
                    onClick={() => setLoginChapter(group.id)}
                  >
                    <span className="login-sheet__chapter-age">
                      {group.ageRange}
                    </span>
                    <span className="login-sheet__chapter-name">
                      {group.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary-pill">
              <span>Continue to dashboard</span>
              <span className="btn-primary-pill__icon">
                <IconGlyph name="arrow-forward" size={22} />
              </span>
            </button>
          </form>
        </ActionSheet>
      )}
    </div>
  );
}
