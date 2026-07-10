const ProgressBar = ({ percentage, completed, total }) => {
  return (
    <div className="progress-wrap">
      <div className="progress-header">
        <span>Progress</span>
        <span>
          {completed}/{total} completed ({percentage}%)
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
