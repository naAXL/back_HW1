import './Card.css';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`${className} card`.trim()}>{children}</div>
  )
}

export default Card
