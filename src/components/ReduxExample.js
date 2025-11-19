import { Provider } from "react-redux";
import store from "./Store";
import Counter from "./Counter";
import TodoList from "./TodoList";
import todoStore from "./TodoStore";

function ReduxExample() {
  return (
    <div>
      <h2> Multiple Stores with Redux</h2>
      <Provider store={store}>
        <div>
          <div>
            <h2> Redux Toolkit Counter</h2>
          </div>
          <Counter />
        </div>
      </Provider>
      <Provider store={todoStore}>
        <div>
          <h3> Todo List (Store 2) </h3>
        </div>
        <TodoList />
      </Provider>
    </div>
  );
}

export default ReduxExample;
