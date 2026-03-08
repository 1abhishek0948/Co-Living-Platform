export const ScoreBadge = ({ score }: { score: number }) => (
  <div className="score-badge">
    <span className="score-badge-value">{score}%</span>
    <span className="score-badge-label">fit</span>
  </div>
);
