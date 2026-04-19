import { useState } from 'react';
import './ExpenseForm.css';
import Button from '../ui/Button';

const ExpenseForm = ({ onGet }) => {
  // One object for all expense forms.
  const [userInputs, setUserInputs] = useState({
    title: '',
    price: '',
    date: '',
  });

  // handles for all input.
  const inputChangeHandler = (event) => {
    const { name, value } = event.target;

    // Changing only one value,
    setUserInputs((prevInputs) => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  const submitHandler = (event) => {
    event.preventDefault();

    // Validation. return if values are empty or price below 0
    if (
      userInputs.title.trim() === '' ||
      userInputs.price.trim() === '' ||
      userInputs.date.trim() === '' ||
      Number(userInputs.price) <= 0
    ) {
      return;
    }

    // Making the final expense object.
    onGet({
      title: userInputs.title.trim(),
      price: Number(userInputs.price),
      date: new Date(userInputs.date),
    });

    // Clearing form
    setUserInputs({
      title: '',
      price: '',
      date: '',
    });
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="new-expense__controls">
        <div className="new-expense__control">
          <label htmlFor="expense-title">Title</label>
          <input
            id="expense-title"
            name="title"
            type="text"
            value={userInputs.title}
            onChange={inputChangeHandler}
          />
        </div>

        <div className="new-expense__control">
          <label htmlFor="expense-price">Price</label>
          <input
            id="expense-price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={userInputs.price}
            onChange={inputChangeHandler}
          />
        </div>

        <div className="new-expense__control">
          <label htmlFor="expense-date">Date</label>
          <input
            id="expense-date"
            name="date"
            type="date"
            min="2020-01-01"
            max="2030-12-31"
            value={userInputs.date}
            onChange={inputChangeHandler}
          />
        </div>
      </div>

      <div className="new-expense__actions">
        <Button type="submit">Add Expense</Button>
      </div>
    </form>
  );
};

export default ExpenseForm;
