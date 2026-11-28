import { useState } from 'react';
import StatusBar from '../components/StatusBar';
import { ChapterIllustration, IconGlyph } from '../components/Illustrations';
import {
  AGE_GROUPS,
  LIFESTYLE_OPTIONS,
  getAgeGroupConfig,
} from '../data/ageExperiences';
import './PersonalizationScreen.css';

export default function PersonalizationScreen({
  selectedAgeGroup,
  selectedLifestyle,
  questionAnswers,
  onSelectAgeGroup,
  onSelectLifestyle,
  onAnswerQuestion,
  onBackToWelcome,
  onComplete,
}) {
  const [step, setStep] = useState(1);
  const currentGroup = getAgeGroupConfig(selectedAgeGroup);

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      onBackToWelcome();
    }
  };

  return (
    <div className="personalization-screen">
      <StatusBar />

      <main className="personalization-body">
        <div className="personalization-topbar">
          <div className="personalization-topbar__left">
            <button
              type="button"
              className="personalization-back"
              onClick={handleBack}
              aria-label={step === 2 ? 'Back to chapter selection' : 'Back to welcome'}
            >
              <IconGlyph name="arrow-back" size={24} />
            </button>
            <span className="personalization-eyebrow">A LITTLE ABOUT YOU</span>
          </div>
          <span className="personalization-step">{step} of 2</span>
        </div>

        <div className="personalization-progress" aria-hidden="true">
          <div
            className="personalization-progress__fill"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        {step === 1 ? (
          <>
            <h1 className="personalization-title">
              Let&apos;s make this
              <br />
              experience yours!
            </h1>
            <p className="personalization-subtitle">
              Different lives. A shared little planet.
            </p>

            <p className="personalization-question">Which chapter are you in?</p>

            <div className="chapter-grid" role="radiogroup" aria-label="Age chapter">
              {AGE_GROUPS.map((group) => {
                const isSelected = group.id === selectedAgeGroup;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`chapter-card ${
                      isSelected ? 'chapter-card--selected' : ''
                    }`}
                    style={{ backgroundColor: group.chapterBg }}
                    onClick={() => onSelectAgeGroup(group.id)}
                  >
                    <ChapterIllustration
                      index={group.illustrationIndex}
                      width={70}
                      height={78.75}
                      className="chapter-card__illus"
                    />
                    {isSelected && (
                      <span className="chapter-card__check" aria-hidden="true">
                        <IconGlyph name="check-white" size={14} />
                      </span>
                    )}
                    <span className="chapter-card__age">{group.ageRange}</span>
                    <span className="chapter-card__title">{group.title}</span>
                  </button>
                );
              })}
            </div>

            <p className="personalization-question">And your everyday lifestyle?</p>
            <p className="personalization-subquestion-hint">
              Your age doesn’t have to define your day.
            </p>

            <div
              className="lifestyle-pills"
              role="radiogroup"
              aria-label="Everyday lifestyle"
            >
              {LIFESTYLE_OPTIONS.map((option) => {
                const isSelected = option === selectedLifestyle;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`lifestyle-pill ${
                      isSelected ? 'lifestyle-pill--selected' : ''
                    }`}
                    onClick={() => onSelectLifestyle(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div
              className="step2-chapter-pill"
              style={{ backgroundColor: currentGroup.chapterBg }}
            >
              <span>
                {currentGroup.ageRange} · {currentGroup.title}
              </span>
            </div>

            <h1 className="personalization-title">
              A few quick clues
              <br />
              about your day.
            </h1>
            <p className="personalization-subtitle">
              Tailored for {currentGroup.title.toLowerCase()} ({selectedLifestyle}).
            </p>

            {currentGroup.questions.map((question) => {
              const selectedOptionId = questionAnswers[question.id];
              return (
                <section key={question.id} className="question-block">
                  <h2 className="question-block__title">{question.prompt}</h2>
                  <div className="question-options">
                    {question.options.map((opt) => {
                      const isSelected = selectedOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`question-option ${
                            isSelected ? 'question-option--selected' : ''
                          }`}
                          onClick={() => onAnswerQuestion(question.id, opt.id)}
                        >
                          <span>{opt.label}</span>
                          <span className="question-option__dot" aria-hidden="true">
                            {isSelected && (
                              <IconGlyph name="check-white" size={11} />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </>
        )}
      </main>

      <footer className="personalization-footer">
        {step === 1 ? (
          <button
            type="button"
            className="btn-primary-pill"
            onClick={() => setStep(2)}
          >
            <span>Find my little impact</span>
            <span className="btn-primary-pill__icon">
              <IconGlyph name="arrow-forward" size={22} />
            </span>
          </button>
        ) : (
          <>
            <button
              type="button"
              className="btn-primary-pill"
              onClick={onComplete}
            >
              <span>See my {currentGroup.title}</span>
              <span className="btn-primary-pill__icon">
                <IconGlyph name="arrow-forward" size={22} />
              </span>
            </button>
            <button
              type="button"
              className="personalization-skip"
              onClick={onComplete}
            >
              Skip check-in for now
            </button>
          </>
        )}

        <p className="personalization-footer__note">
          You can always change this later.
        </p>

        <div className="home-indicator-wrap" aria-hidden="true">
          <div className="home-indicator" />
        </div>
      </footer>
    </div>
  );
}
