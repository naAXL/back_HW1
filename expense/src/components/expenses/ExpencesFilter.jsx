import './ExpencesFilter.css';

const ExpensesFilter = ({ selectedYear, onChangeFilter, years }) => {
  // Used when selecting new value in dropdown menu
  // event.target.value contains chose date
  const dropdownChangeHandler = (event) => {
    onChangeFilter(event.target.value);
  };

  return (
    <div className="expenses-filter">
      <div className="expenses-filter__control">
        <label htmlFor="year-filter">Filter by year</label>

        {/*
            value makes select controllable element
          Fully synchronized with React state
        */}
        <select
          id="year-filter"
          value={selectedYear}
          onChange={dropdownChangeHandler}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ExpensesFilter;
