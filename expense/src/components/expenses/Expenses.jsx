import { useMemo, useState } from 'react';
import Card from '../ui/Card';
import ExpenseItem from './ExpenseItem';
import ExpensesFilter from './ExpencesFilter';
import './Expenses.css';

const Expenses = ({ expenses }) => {
  //Calculating available years based on expenses
  // useMeme is used for optimization in order to not go through
  //whole array every time
  const availableYears = useMemo(() => {
    const years = expenses.map((expense) => expense.date.getFullYear().toString());

    // Set filter duplicates then sorts than based on year (descending)
    return [...new Set(years)].sort((a, b) => Number(b) - Number(a));
  }, [expenses]);

  // Shows closest available year, if empty shows current year
  const [filteredYear, setFilteredYear] = useState(
    availableYears[0] ?? new Date().getFullYear().toString()
  );

  // Changes local filter when user changes year in select
  const filterChangeHandler = (selectedYear) => {
    setFilteredYear(selectedYear);
  };

  // Filtering expenses based on selected year
  const filteredExpenses = expenses.filter((expense) => {
    return expense.date.getFullYear().toString() === filteredYear;
  });

  return (
    <Card className="expenses">
      <ExpensesFilter
        selectedYear={filteredYear}
        onChangeFilter={filterChangeHandler}
        years={availableYears}
      />

      {/*
        Shown in case no matches are found
      */}
      {filteredExpenses.length === 0 ? (
        <p className="expenses__fallback">No expenses found for this year.</p>
      ) : (
        filteredExpenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} />
        ))
      )}
    </Card>
  );
};

export default Expenses;
