import "./styles/loading.css";

const Loading = () => {
  return (
    <div className="loading">
      <div class="spinner">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <p className="text">Loading...</p>
    </div>
  );
};

export default Loading;
