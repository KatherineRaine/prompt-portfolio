import React, { useState } from 'react';
import { apps, snapshotDate } from '../../data/aiDispatch';
import './AppTree.scss';

const total = apps.reduce((sum, app) => sum + app.tokens, 0);
const anyEstimated = apps.some((app) => app.estimated);

const day = (date) => new Date(`${date}T12:00`).toLocaleDateString('en-CA', {
  year: 'numeric', month: 'short', day: 'numeric'
});
const share = (tokens) => {
  const percent = (tokens / total) * 100;
  return percent < 1 ? 'under 1%' : `${Math.round(percent)}%`;
};
const initials = (name) => name.split(' ').slice(0, 2).map((word) => word[0]).join('');

const Icon = ({ app }) => (app.icon
  ? <img className="app-icon" src={app.icon} alt="" />
  : <span className="app-icon" aria-hidden="true">{initials(app.name)}</span>);

// The app tree from the tracker: every project as an icon, with its summary,
// dates and share of the tokens when chosen.
const AppTree = () => {
  const [chosen, setChosen] = useState(null);

  return (
    <div className="app-tree">
      <div className="app-tree-top">
        <h3>App tree</h3>
        <p>
          {`${apps.length} projects, ${total.toLocaleString('en-CA')}${anyEstimated ? '*' : ''} tokens so far. Choose one for details.`}
        </p>
      </div>

      <div className="app-tiles">
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            aria-pressed={chosen === app}
            onClick={() => setChosen(chosen === app ? null : app)}
          >
            <Icon app={app} />
            {app.name}
          </button>
        ))}
      </div>

      <div className="app-details" aria-live="polite">
        {chosen ? (
          <>
            <div className="app-heading">
              <Icon app={chosen} />
              <div>
                <h4>{chosen.name}</h4>
                <span className={`app-status is-${chosen.status.toLowerCase()}`}>{chosen.status}</span>
              </div>
            </div>
            <p>{chosen.summary}</p>
            <dl>
              <div>
                <dt>Tokens</dt>
                <dd>{`${chosen.tokens.toLocaleString('en-CA')}${chosen.estimated ? '*' : ''}`}</dd>
              </div>
              <div>
                <dt>Share of all work</dt>
                <dd>{share(chosen.tokens)}</dd>
              </div>
              <div>
                <dt>First worked on</dt>
                <dd>{day(chosen.started)}</dd>
              </div>
              <div>
                <dt>Last updated</dt>
                <dd>{day(chosen.updated)}</dd>
              </div>
            </dl>
            <span className="app-share" aria-hidden="true">
              <i style={{ width: `${(chosen.tokens / total) * 100}%` }} />
            </span>
          </>
        ) : (
          <p className="app-empty">Choose an app to see what it is and how much work has gone into it.</p>
        )}
      </div>

      <p className="app-note">
        {`Snapshot from ${day(snapshotDate)}.${anyEstimated ? ' * Partly estimated, because some early work was never measured.' : ''}`}
      </p>
    </div>
  );
};

export default AppTree;
