import UseToggle from "./hooks/UseToggle";

function CustomHooksExample() {
  const [isModalOpen, { toggle, setTrue, setFalse }] = UseToggle(false);

  return (
    <div>
      <h2> Custom Hook : Use Toggle </h2>
      <div>
        <button onClick={toggle}> Toggle Modal </button>
        <button onClick={setTrue}> Open Modal </button>
        <button onClick={setFalse}> Close Modal </button>
      </div>
      {isModalOpen && (
        <div>
          <h3> Model Content </h3>
          <p> This is a modal Content </p>

          <button onClick={setFalse}>close</button>
        </div>
      )}
    </div>
  );
}

export default CustomHooksExample;
