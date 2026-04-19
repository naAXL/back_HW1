import { useState } from 'react';
import './App.css';
import Expenses from './components/expenses/Expenses';
import NewExpenses from './components/newExepnses/NewExpenses';


// these are dummy expenses for testing
const DUMMY_EXPENSES = [
  {
    id: 'e1',
    title: 'Cola',
    price: 100,
    date: new Date(2025, 1, 12),
  },
  {
    id: 'e2',
    title: 'Carpet',
    price: 2500,
    date: new Date(2026, 10, 9),
  },
  {
    id: 'e3',
    title: 'Sofa',
    price: 10330,
    date: new Date(2024, 3, 6),
  },
];

function App() {

  // Here is stored an array with all expenses
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES);

  // This handler receives a new expense from the child component
  // We add it to the beginning of the array so that the new element is displayed at the top immediately
  const addExpenseHandler = (expense) => {

    // prevExpenses is always the up-to-date previous state of the expenses array,
    // even if multiple updates were queued
    setExpenses((prevExpenses) => [expense, ...prevExpenses]);
  };

  return (
    <div className="App">
      {/*
        Form for adding a new expense.
        Passing the function up via the 'onAdd' prop
        so the child component can send new data back to App.
      */}
      <NewExpenses onAdd={addExpenseHandler} />

      {/*
        list of expenses
        passing the current array of expenses to the component
        for filtering and rendering
      */}
      <Expenses expenses={expenses} />
    </div>
  );
}

export default App;
