import { ChapterIllustration, IconGlyph } from '../Illustrations';
import { AGE_GROUPS, LIFESTYLE_OPTIONS } from '../../data/ageExperiences';
import CarbonCalculator from '../CarbonCalculator';
import './SecondaryTabs.css';

export function FootprintTab({ config }) {
  const categories =
    config.categories || config.footprintSummary.categories || [];
  const maxKg = Math.max(...categories.map((c) => c.kg || 1), 1);

  return (
    <div className="dash-body">
      <section
        className="tab-card tab-card--tinted"
        style={{ backgroundColor: config.chapterBg }}
      >
        <p className="tab-card__eyebrow">{config.eyebrow} · EXPLANATION</p>
        <h2 className="tab-card__title">
          {config.footprintSummary.explanationTitle}
        </h2>
        <p className="tab-card__body" style={{ color: 'var(--ink-forest)' }}>
          {config.footprintSummary.explanationBody}
        </p>
      </section>

      {categories.length > 0 && (
        <section className="tab-card">
          <h3 className="section-heading-serif" style={{ fontSize: '19px' }}>
            {config.footprintSummary.heading}
          </h3>
          <div className="footprint-bars">
            {categories.map((cat) => {
              const label = cat.label || cat.name;
              const val = cat.value || `${cat.kg} kg`;
              const pct = Math.max(12, Math.round((cat.kg / maxKg) * 100));
              const fillColor =
                cat.markerColor || cat.bg || cat.color || 'var(--ink-forest)';

              return (
                <div key={label} className="footprint-bar-row">
                  <div className="footprint-bar-row__top">
                    <span className="footprint-bar-row__name">{label}</span>
                    <span className="footprint-bar-row__val">{val}</span>
                  </div>
                  <div className="footprint-bar-row__track">
                    <div
                      className="footprint-bar-row__fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor:
                          fillColor === '#faf6ed' ? 'var(--ink-forest)' : fillColor,
                      }}
                    />
                  </div>
                  {cat.tip && (
                    <p
                      style={{
                        fontSize: '11px',
                        color: 'var(--ink-sage)',
                        marginTop: '4px',
                      }}
                    >
                      {cat.tip}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <h3 className="section-heading-serif" style={{ fontSize: '19px' }}>
        Tailored recommendations
      </h3>
      <div className="rec-list">
        {config.recommendations.map((rec) => (
          <div key={rec.id} className="rec-item">
            <div className="rec-item__top">
              <span className="rec-item__title">{rec.title}</span>
              <span className="rec-item__impact">{rec.impact}</span>
            </div>
            <p className="rec-item__desc">{rec.description}</p>
          </div>
        ))}
      </div>
      <CarbonCalculator ageGroupId={config.id}/>
    </div>
  );
}

export function ChallengesTab({
  config,
  missions,
  publicChallenges = [],
  onToggleMission,
  onOpenQuiz,
}) {
  const completedCount = missions.filter((m) => m.completed).length;

  return (
    <div className="dash-body">
      <div
        className="tab-card tab-card--tinted"
        style={{ backgroundColor: 'var(--pastel-sage)' }}
      >
        <p className="tab-card__eyebrow">{config.eyebrow} · ECO MISSIONS</p>
        <h2 className="tab-card__title">
          {completedCount} of {missions.length} completed today
        </h2>
        <p className="tab-card__body" style={{ color: 'var(--ink-forest)' }}>
          Tap any mission below to mark it done and see how much carbon it saves.
        </p>
      </div>

      {missions.map((mission) => (
        <button
          key={mission.id}
          type="button"
          className={`mission-full-card ${
            mission.completed ? 'mission-full-card--done' : ''
          }`}
          onClick={() => onToggleMission(mission.id)}
          aria-pressed={mission.completed}
        >
          <span
            className="mission-full-card__tile"
            style={{ backgroundColor: mission.tileBg }}
          >
            <IconGlyph
              name={mission.icon === 'check' ? 'check-everyday' : mission.icon}
              size={22}
            />
          </span>

          <span className="mission-full-card__content">
            <span className="mission-full-card__head">
              <span className="mission-full-card__title">{mission.title}</span>
              <span
                className={`ye-mission-pts ${
                  mission.completed ? 'ye-mission-pts--done' : ''
                }`}
              >
                {mission.completed ? 'Done ✓' : `+${mission.points}`}
              </span>
            </span>
            <span className="mission-full-card__sub" style={{ display: 'block' }}>
              {mission.subtitle}
            </span>
            <span className="mission-full-card__why" style={{ display: 'block' }}>
              {mission.explanation}
            </span>
          </span>
        </button>
      ))}

      {publicChallenges.length > 0 && (
        <div style={{ marginTop: '14px' }}>
          <h3
            className="section-heading-serif"
            style={{ fontSize: '18px', marginBottom: '10px' }}
          >
            Community challenges
          </h3>
          {publicChallenges.map((ch) => (
            <div key={ch.id} className="rec-item" style={{ marginBottom: '10px' }}>
              <div className="rec-item__top">
                <span className="rec-item__title">{ch.title}</span>
                {typeof ch.points === 'number' && (
                  <span className="rec-item__impact">+{ch.points} pts</span>
                )}
              </div>
              {ch.description && (
                <p className="rec-item__desc">{ch.description}</p>
              )}
              {(ch.category || ch.difficulty) && (
                <p
                  style={{
                    fontSize: '11px',
                    color: 'var(--ink-sage)',
                    marginTop: '6px',
                  }}
                >
                  {[ch.category, ch.difficulty].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {config.quiz && (
        <button type="button" className="ye-quiz-card" onClick={onOpenQuiz}>
          <div>
            <p className="ye-quiz-card__eyebrow">{config.quiz.eyebrow}</p>
            <p className="ye-quiz-card__q">
              {config.quiz.questionLines[0]} {config.quiz.questionLines[1]}
            </p>
          </div>
          <IconGlyph name="arrow-right-dark" size={22} />
        </button>
      )}
    </div>
  );
}

export function YouTab({
  config,
  userName,
  selectedAgeGroup,
  selectedLifestyle,
  publicBadges = [],
  onSelectAgeGroup,
  onSelectLifestyle,
  onRedoPersonalization,
  onReturnWelcome,
}) {
  return (
    <div className="dash-body">
      <section className="tab-card" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <ChapterIllustration
          index={config.illustrationIndex}
          width={64}
          height={72}
        />
        <div>
          <p className="tab-card__eyebrow">ACTIVE CHAPTER</p>
          <h2 className="tab-card__title" style={{ marginBottom: '2px' }}>
            {userName ? `${userName} · ` : ''}
            {config.title}
          </h2>
          <p className="tab-card__body">
            {config.ageRange} · {selectedLifestyle}
          </p>
        </div>
      </section>

      <h3 className="section-heading-serif" style={{ fontSize: '19px' }}>
        Switch age experience
      </h3>
      <p style={{ fontSize: '12px', color: 'var(--ink-sage)', marginTop: '4px' }}>
        Changes your dashboard, questions, missions, and carbon explanations immediately.
      </p>

      <div className="you-switcher-grid" role="radiogroup" aria-label="Switch age group">
        {AGE_GROUPS.map((group) => {
          const isSelected = group.id === selectedAgeGroup;
          return (
            <button
              key={group.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`you-chapter-btn ${
                isSelected ? 'you-chapter-btn--selected' : ''
              }`}
              style={{ backgroundColor: group.chapterBg }}
              onClick={() => onSelectAgeGroup(group.id)}
            >
              {isSelected && (
                <span className="you-chapter-btn__check" aria-hidden="true">
                  <IconGlyph name="check-white" size={12} />
                </span>
              )}
              <span className="you-chapter-btn__age">{group.ageRange}</span>
              <span className="you-chapter-btn__name">{group.title}</span>
            </button>
          );
        })}
      </div>

      <h3
        className="section-heading-serif"
        style={{ fontSize: '18px', marginBottom: '10px' }}
      >
        Everyday lifestyle
      </h3>
      <div className="lifestyle-pills" style={{ marginBottom: '18px' }}>
        {LIFESTYLE_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`lifestyle-pill ${
              opt === selectedLifestyle ? 'lifestyle-pill--selected' : ''
            }`}
            onClick={() => onSelectLifestyle(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      {publicBadges.length > 0 && (
        <div style={{ marginBottom: '18px' }}>
          <h3
            className="section-heading-serif"
            style={{ fontSize: '18px', marginBottom: '10px' }}
          >
            Available badges
          </h3>
          <div className="rec-list" style={{ marginTop: 0 }}>
            {publicBadges.map((badge) => (
              <div key={badge.id} className="rec-item">
                <div className="rec-item__top">
                  <span className="rec-item__title">
                    {badge.icon ? `${badge.icon} ` : ''}
                    {badge.name}
                  </span>
                </div>
                {badge.description && (
                  <p className="rec-item__desc">{badge.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="you-actions">
        <button
          type="button"
          className="btn-primary-pill"
          onClick={onRedoPersonalization}
        >
          <span>Update lifestyle check-in</span>
          <span className="btn-primary-pill__icon">
            <IconGlyph name="arrow-forward" size={22} />
          </span>
        </button>

        <button
          type="button"
          className="btn-secondary-pill"
          onClick={onReturnWelcome}
        >
          Back to Welcome screen
        </button>
      </div>
    </div>
  );
}
