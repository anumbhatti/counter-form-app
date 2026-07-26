import { FaPlus, FaMinus, FaUndoAlt } from "react-icons/fa";

function Counter({ count, increase, decrease, reset }) {
  const getStatus = () => {
    if (count === 0) return "Empty";
    if (count <= 5) return "Low";
    if (count <= 10) return "Medium";
    return "High";
  };

  const getStatusClass = () => {
    if (count === 0) return "status empty";
    if (count <= 5) return "status low";
    if (count <= 10) return "status medium";
    return "status high";
  };

  return (
    <div className="card counter-card">

      <h2>Counter</h2>

      <div className="counter-circle">
        <span>{count}</span>
      </div>

      <p className={getStatusClass()}>
        Status : {getStatus()}
      </p>

      <div className="btn-group">

        <button className="btn increment" onClick={increase}>
          <FaPlus />
          <span>Increase</span>
        </button>

        <button
          className="btn decrement"
          onClick={decrease}
          disabled={count === 0}
        >
          <FaMinus />
          <span>Decrease</span>
        </button>

        <button className="btn reset" onClick={reset}>
          <FaUndoAlt />
          <span>Reset</span>
        </button>

      </div>

    </div>
  );
}

export default Counter;