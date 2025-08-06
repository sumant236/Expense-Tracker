import { useReducer, useState } from "react";
import ExpenseForm from "./components/ExpenseForm/ExpenseForm";
import ExpenseInfo from "./components/ExpenseInfo/ExpenseInfo";
import ExpenseList from "./components/ExpenseList/ExpenseList";
import "./App.css";

const reducer = (state, action) => {
  const { payload } = action;
  switch (action.type) {
    case "ADD_EXPENSE": {
      return {
        expenses: [payload.expense, ...state.expenses],
      };
    }
    case "REMOVE_EXPENSE": {
      return {
        expenses: state.expenses.filter((expense) => expense.id !== payload.id),
      };
    }
    //add logic for updating the expense here
    case "UPDATE": {
      return {
        expenses: state.expenses.map((expense) => {
          if (expense.id === payload.id) {
            return {
              ...expense,
              text: payload.text,
              amount: payload.amount,
            };
          }
          return expense;
        }),
      };
    }
    default:
      return state;
  }
};
// Use proper state management for populating the form in the expenseForm component on clicking the edit icon in the Transaction component
function App() {
  const [state, dispatch] = useReducer(reducer, { expenses: [] });
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  const addExpense = (expense) => {
    dispatch({ type: "ADD_EXPENSE", payload: { expense } });
  };

  const deleteExpense = (id) => {
    dispatch({ type: "REMOVE_EXPENSE", payload: { id } });
  };

  const updateExpense = (newExpense) => {
    setExpenseToEdit(newExpense);
    dispatch({
      type: "UPDATE",
      payload: {
        id: newExpense.id,
        text: newExpense.text,
        amount: newExpense.amount,
      },
    });
    setExpenseToEdit(null);
  };

  return (
    <>
      <h2 className="mainHeading">Expense Tracker</h2>
      <div className="App">
        <ExpenseForm
          addExpense={addExpense}
          // Pass the props for populating the form with expense text and amount
          expenseToEdit={expenseToEdit}
          updateExpense={updateExpense}
        />
        <div className="expenseContainer">
          <ExpenseInfo expenses={state.expenses} />
          <ExpenseList
            expenses={state.expenses}
            deleteExpense={deleteExpense}
            // Pass props to update a transacation
            setExpenseToEdit={setExpenseToEdit}
          />
        </div>
      </div>
    </>
  );
}

export default App;
