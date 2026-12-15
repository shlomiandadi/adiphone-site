import { defaultSteps } from '../ProcessSteps';

export default function ProcessShowcase() {
  return (
    <section className="sc-pr" aria-labelledby="sc-pr-title">
      <div className="sc-w">
        <p className="sc-kicker"><i aria-hidden="true" />איך זה עובד</p>
        <h2 id="sc-pr-title" className="sc-h2" data-split>תהליך העבודה שלנו</h2>
        <ol className="sc-steps" data-steps>
          {defaultSteps.map((step, index) => (
            <li key={step.title} className="sc-st" data-fold="step">
              <span className="sc-st__n sc-en" aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className="sc-st__h3">{step.title}</h3>
                <p className="sc-st__p">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
