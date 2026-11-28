import {
  ChapterIllustration,
  IconGlyph,
  PlanetIllustration,
} from '../Illustrations';
import donutElectricity from '../../assets/figma/donut-electricity.svg';
import donutCommuting from '../../assets/figma/donut-commuting.svg';
import donutShopping from '../../assets/figma/donut-shopping.svg';
import donutTravel from '../../assets/figma/donut-travel.svg';
import './TodayViews.css';

export function YoungExplorersToday({
  config,
  missions,
  youngExplorersProgress,
  earnedBadges,
  streakProgress,
  onToggleMission,
  onSeeAllMissions,
  onOpenQuiz,
}) {
  const currentPoints = youngExplorersProgress?.points ?? config.hero.points;
  const currentLevel = youngExplorersProgress?.level ?? 4;
  const levelTitle = youngExplorersProgress?.levelTitle ?? 'LITTLE FOREST';
  const pointsGoal = youngExplorersProgress?.pointsGoal ?? config.hero.pointsGoal;
  const levelLabel = `LEVEL ${String(currentLevel).padStart(2, '0')} · ${levelTitle}`;
  const streakDays = streakProgress?.currentDays ?? config.hero.streakDays;
  const badgesCount = earnedBadges?.length ?? config.hero.badgesCount;

  const completedTodayCount = missions.filter((m) => m.completed).length + 2;
  const pct = Math.min(100, Math.round((currentPoints / pointsGoal) * 100));

  return (
    <div className="dash-body">
      <section className="ye-hero" aria-label="Your growing planet">
        <div className="ye-hero__left">
          <span className="pill-ivory">{levelLabel}</span>

          <h2 className="ye-hero__title">
            {config.hero.titleLines[0]}
            <br />
            {config.hero.titleLines[1]}
          </h2>

          <div>
            <p className="ye-hero__choices">
              {completedTodayCount} kind choices today
            </p>
            <div
              className="progress-bar-track"
              style={{ width: '150px', backgroundColor: 'var(--surface-ivory)' }}
            >
              <div
                className="progress-bar-fill"
                style={{ width: `${pct}%`, backgroundColor: 'var(--ink-forest)' }}
              />
            </div>
            <p className="ye-hero__points-label">
              {currentPoints} / {pointsGoal} planet points
            </p>
          </div>
        </div>

        <div className="ye-hero__art">
          <PlanetIllustration variant="dashboard" />
        </div>
      </section>

      <div className="ye-status-row">
        <span className="pill-peach">{streakDays}-day streak</span>
        <div className="ye-badges">
          <IconGlyph name="star" size={24} />
          <span>{badgesCount} badges earned</span>
        </div>
      </div>

      <div className="ye-missions-header">
        <h2 className="section-heading-serif">{config.missionsTitle}</h2>
        <button
          type="button"
          className="ye-see-all"
          onClick={onSeeAllMissions}
        >
          See all
        </button>
      </div>

      <div className="ye-mission-list">
        {missions.slice(0, 2).map((mission, idx) => (
          <div key={mission.id}>
            <button
              type="button"
              className="ye-mission-row"
              onClick={() => onToggleMission(mission.id)}
              aria-pressed={mission.completed}
            >
              <span
                className="ye-mission-tile"
                style={{ backgroundColor: mission.tileBg }}
              >
                <IconGlyph name={mission.icon} size={23} />
              </span>
              <span className="ye-mission-text">
                <span className="ye-mission-title" style={{ display: 'block' }}>
                  {mission.title}
                </span>
                <span className="ye-mission-sub" style={{ display: 'block' }}>
                  {mission.subtitle}
                </span>
              </span>
              <span
                className={`ye-mission-pts ${
                  mission.completed ? 'ye-mission-pts--done' : ''
                }`}
              >
                {mission.completed ? 'Done ✓' : `+${mission.points}`}
              </span>
            </button>
            {idx < 2 && <div className="ye-mission-divider" />}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="ye-quiz-card"
        onClick={onOpenQuiz}
      >
        <div>
          <p className="ye-quiz-card__eyebrow">{config.quiz.eyebrow}</p>
          <p className="ye-quiz-card__q">
            {config.quiz.questionLines[0]}
            <br />
            {config.quiz.questionLines[1]}
          </p>
        </div>
        <IconGlyph name="arrow-right-dark" size={24} />
      </button>

      <div className="ye-fact">
        <IconGlyph name="leaf-small" size={19} />
        <p>{config.tinyFact}</p>
      </div>
    </div>
  );
}

export function CampusToday({
  config,
  weeklyAdjustmentKg,
  challengeRides,
  onIncrementChallenge,
  onOpenFootprint,
  onOpenDetail,
}) {
  const displayWeeklyKg = Math.max(
    12,
    Number((config.hero.value + weeklyAdjustmentKg).toFixed(1)),
  );
  const totalChallenge = config.challenge.totalCount;
  const pct = Math.min(100, Math.round((challengeRides / totalChallenge) * 100));

  return (
    <div className="dash-body">
      <section className="campus-hero" aria-label="Weekly carbon footprint">
        <div>
          <p className="campus-hero__eyebrow">{config.hero.eyebrow}</p>
          <div className="campus-hero__metric-row">
            <span className="campus-hero__value">{displayWeeklyKg.toFixed(1)}</span>
            <span className="campus-hero__unit">{config.hero.unit}</span>
          </div>
          <span className="pill-ivory">{config.hero.trend}</span>
          <p className="campus-hero__goal">{config.hero.goalText}</p>
        </div>

        <ChapterIllustration
          index={config.illustrationIndex}
          width={87}
          height={97.875}
        />
      </section>

      <h2 className="section-heading-serif">{config.footprintHeading}</h2>

      <div className="campus-cats">
        {config.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="campus-cat-btn"
            onClick={onOpenFootprint}
          >
            <span
              className="campus-cat-tile"
              style={{ backgroundColor: cat.bg }}
            >
              <IconGlyph name={cat.icon} size={23} />
            </span>
            <span className="campus-cat-label">{cat.label}</span>
            <span className="campus-cat-value">{cat.value}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="campus-challenge"
        onClick={onIncrementChallenge}
      >
        <p className="campus-challenge__eyebrow">{config.challenge.eyebrow}</p>
        <p className="campus-challenge__title">{config.challenge.title}</p>
        <p className="campus-challenge__desc">
          {challengeRides >= totalChallenge
            ? 'All 3 campus bike rides complete this week!'
            : config.challenge.description}
        </p>
        <div className="campus-challenge__progress-row">
          <div
            className="progress-bar-track"
            style={{ flex: 1, backgroundColor: 'var(--surface-ivory)' }}
          >
            <div
              className="progress-bar-fill"
              style={{ width: `${pct}%`, backgroundColor: 'var(--accent-sage)' }}
            />
          </div>
          <span className="campus-challenge__count">
            {challengeRides}/{totalChallenge}
          </span>
        </div>
      </button>

      <button
        type="button"
        className="campus-wallet-card"
        onClick={() =>
          onOpenDetail({
            title: config.walletTip.title,
            body: config.walletTip.detail,
          })
        }
      >
        <span className="campus-wallet-card__icon">
          <IconGlyph name="wallet" size={26} />
        </span>
        <span className="campus-wallet-card__body">
          <span className="campus-wallet-card__title" style={{ display: 'block' }}>
            {config.walletTip.title}
          </span>
          <span className="campus-wallet-card__text" style={{ display: 'block' }}>
            {config.walletTip.lines[0]}
            <br />
            {config.walletTip.lines[1]}
          </span>
        </span>
        <span className="campus-wallet-card__chev">
          <IconGlyph name="chevron-right" size={17} />
        </span>
      </button>
    </div>
  );
}

export function WorkingToday({
  config,
  monthlyAdjustmentKg,
  onOpenDetail,
}) {
  const displayMonthlyKg = Math.max(
    140,
    Math.round(config.monthly.value + monthlyAdjustmentKg),
  );

  return (
    <div className="dash-body">
      <div className="working-top-row">
        <h2 className="section-heading-serif">{config.monthly.heading}</h2>
        <span className="pill-ivory">{config.monthly.monthLabel}</span>
      </div>

      <div className="working-kpi-row">
        <div>
          <p className="working-kpi__value">{displayMonthlyKg}</p>
          <p className="working-kpi__unit">{config.monthly.unit}</p>
          <span className="pill-sage">{config.monthly.trend}</span>
        </div>

        <div className="working-donut" aria-label="Monthly footprint breakdown chart">
          <div className="working-donut__seg working-donut__seg--elec">
            <img src={donutElectricity} alt="" />
          </div>
          <div className="working-donut__seg working-donut__seg--commute">
            <img src={donutCommuting} alt="" />
          </div>
          <div className="working-donut__seg working-donut__seg--shop">
            <img src={donutShopping} alt="" />
          </div>
          <div className="working-donut__seg working-donut__seg--travel">
            <img src={donutTravel} alt="" />
          </div>
          <div className="working-donut__center">
            <IconGlyph name="leaf-donut" size={35} />
            <span className="working-donut__label">{config.monthly.donutLabel}</span>
          </div>
        </div>
      </div>

      <div className="working-divider" />

      <div className="working-breakdown">
        {config.categories.map((cat) => (
          <div key={cat.id} className="working-cat">
            <div className="working-cat__left">
              <IconGlyph name={cat.icon} size={22} />
              <span
                className="working-cat__marker"
                style={{ backgroundColor: cat.markerColor }}
              />
            </div>
            <div>
              <p className="working-cat__label">{cat.label}</p>
              <p className="working-cat__value">{cat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-heading-serif">{config.recommendationSectionTitle}</h2>

      <button
        type="button"
        className="working-rec-card"
        onClick={() =>
          onOpenDetail({
            title: config.featuredRecommendation.title,
            body: config.featuredRecommendation.detail,
          })
        }
      >
        <div>
          <p className="working-rec-card__eyebrow">
            {config.featuredRecommendation.eyebrow}
          </p>
          <p className="working-rec-card__title">
            {config.featuredRecommendation.title}
          </p>
          <p className="working-rec-card__body">
            {config.featuredRecommendation.bodyLines[0]}
            <br />
            {config.featuredRecommendation.bodyLines[1]}
          </p>
        </div>

        <ChapterIllustration
          index={config.illustrationIndex}
          width={77}
          height={86.625}
        />
      </button>

      <button
        type="button"
        className="working-compact-rec"
        onClick={() =>
          onOpenDetail({
            title: config.secondaryRecommendation.title,
            body: config.secondaryRecommendation.detail,
          })
        }
      >
        <IconGlyph name="bolt" size={25} />
        <span className="working-compact-rec__body">
          <span className="working-compact-rec__title" style={{ display: 'block' }}>
            {config.secondaryRecommendation.title}
          </span>
          <span className="working-compact-rec__sub" style={{ display: 'block' }}>
            {config.secondaryRecommendation.subtitle}
          </span>
        </span>
        <IconGlyph name="chevron-right" size={20} />
      </button>
    </div>
  );
}

export function EverydayLivingToday({
  config,
  missions,
  energyAdjustmentKwh,
  onToggleMission,
  onOpenDetail,
}) {
  const featuredMission =
    missions.find((m) => m.id === config.featuredHabit.id) || missions[0];
  const completedCount = missions.filter((m) => m.completed).length;
  const totalCount = missions.length;
  const displayKwh = Math.max(
    3.5,
    Number((config.energyCard.value + energyAdjustmentKwh).toFixed(1)),
  );

  return (
    <div className="dash-body">
      <section className="everyday-hero" aria-label="Home, a little greener">
        <div>
          <p className="everyday-hero__eyebrow">{config.hero.eyebrow}</p>
          <h2 className="everyday-hero__title">
            {config.hero.titleLines[0]}
            <br />
            {config.hero.titleLines[1]}
          </h2>
          <span className="pill-ivory" style={{ fontSize: '13px', padding: '5px 12px' }}>
            {completedCount} of {totalCount} habits done
          </span>
        </div>

        <ChapterIllustration
          index={config.illustrationIndex}
          width={106}
          height={119.25}
        />
      </section>

      <h2 className="everyday-section-title">{config.energyHeading}</h2>

      <section className="everyday-energy-card" aria-label="Today's electricity">
        <div className="everyday-energy-card__top">
          <IconGlyph name="bolt-everyday" size={26} />
          <span className="everyday-energy-card__label">
            {config.energyCard.title}
          </span>
        </div>

        <div className="everyday-energy-card__bottom">
          <div className="everyday-energy-card__reading">
            <span className="everyday-energy-card__value">
              {displayKwh.toFixed(1)}
            </span>
            <span className="everyday-energy-card__unit">
              {config.energyCard.unit}
            </span>
          </div>

          <div className="everyday-energy-card__delta">
            <span className="everyday-energy-card__delta-pill">
              {config.energyCard.deltaBadge}
            </span>
            <span className="everyday-energy-card__delta-sub">
              {config.energyCard.deltaSubtext}
            </span>
          </div>
        </div>
      </section>

      <h2 className="everyday-section-title">{config.habitSectionTitle}</h2>

      <button
        type="button"
        className="everyday-habit-row"
        onClick={() => onToggleMission(featuredMission.id)}
        aria-pressed={featuredMission.completed}
      >
        <span
          className={`everyday-habit-box ${
            featuredMission.completed ? 'everyday-habit-box--checked' : ''
          }`}
          aria-hidden="true"
        >
          {featuredMission.completed && (
            <IconGlyph name="check-everyday" size={21} />
          )}
        </span>
        <span>
          <span className="everyday-habit-title" style={{ display: 'block' }}>
            {featuredMission.title}
          </span>
          <span className="everyday-habit-sub" style={{ display: 'block' }}>
            {featuredMission.subtitle}
          </span>
        </span>
      </button>

      <button
        type="button"
        className="everyday-wisdom-card"
        onClick={() =>
          onOpenDetail({
            title: config.wisdomCard.title,
            body: 'Watering early in the morning reduces midday evaporation by up to 30%, keeping soil cool and conserving household water.',
          })
        }
      >
        <span className="everyday-wisdom-card__icon">
          <IconGlyph name="drop-everyday" size={27} />
        </span>
        <span>
          <span className="everyday-wisdom-card__title" style={{ display: 'block' }}>
            {config.wisdomCard.title}
          </span>
          <span className="everyday-wisdom-card__text" style={{ display: 'block' }}>
            {config.wisdomCard.lines[0]}
            <br />
            {config.wisdomCard.lines[1]}
          </span>
        </span>
      </button>
    </div>
  );
}
