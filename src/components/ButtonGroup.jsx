import './ButtonGroup.css';

const ButtonGroup = ({ onChangeCat, onShowFact, onReset }) => {
  return (
    <div className="button-group">
      <button className="btn" onClick={onChangeCat}>
        🔄 고양이 바꾸기
      </button>
      <button className="btn" onClick={onShowFact}>
        💡 고양이 상식
      </button>
      <button className="btn btn-reset" onClick={onReset}>
        🔁 초기화
      </button>
    </div>
  );
};

export default ButtonGroup;
