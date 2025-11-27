import './Stats.css';

const Stats = ({ petCount, catChanges, factViews }) => {
  return (
    <div className="stats">
      <div className="stat-item">
        <span className="stat-value">{petCount}</span>
        <span className="stat-label">쓰다듬은 횟수</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{catChanges}</span>
        <span className="stat-label">고양이 변경</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{factViews}</span>
        <span className="stat-label">상식 조회</span>
      </div>
    </div>
  );
};

export default Stats;
