import './ExpenseDate.css';

const ExpenseDate = ({ date }) => {
  const year = date.getFullYear();

  // converting moth to full name (January, February, etc.)
  const month = date.toLocaleString('en-US', { month: 'long' });

  // converting day to 2 digit number
  const day = date.toLocaleString('en-US', { day: '2-digit' });

  return (
    <div className="expense-date">
      <div className="expense-date__day">{day}</div>
      <div className="expense-date__month">{month}</div>
      <div className="expense-date__year">{year}</div>
    </div>
  );
};

export default ExpenseDate;
