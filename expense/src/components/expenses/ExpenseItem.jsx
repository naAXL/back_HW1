import ExpenseDate from './ExpenseDate';
import './ExpenseItem.css';

const ExpenseItem = ({ props }) => {
  return (
    <div className="expense-item">
      {/* separate component for date */}
      <ExpenseDate date={props.date} />

      {/*
        displaying title and price
      */}
      <div className="expense-item__description">
        <h2>{props.title}</h2>
        <div className="expense-item__price">{props.price} KGS</div>
      </div>
    </div>
  );
};

export default ExpenseItem;
