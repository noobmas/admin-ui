import PropTypes from "prop-types";
import Icon from "../Elements/Icons.jsx";
import Card from "../Elements/Card";

function CardExpenseBreakdown({ data }) {
  return (
    <Card
      title="Expenses Breakdown"
      desc={
        <div className="h-full gap-4 md:grid md:grid-cols-3">
          {data.map((item) => (
            <div
              key={item.id}
              className="my-4 flex items-center justify-between"
            >
              <div className="flex">
                <div className="flex flex-col place-content-center rounded-lg bg-special-bg px-3 py-5 text-gray-02">
                  {item.icon}
                </div>
                <div className="ms-4">
                  <span className="text-gray-02">{item.category}</span>
                  <br />
                  <span className="text-lg font-bold">${item.amount}</span>
                  <div className="flex">
                    <span className="text-gray-02">{item.percentage}%*</span>
                    {item.arrow}
                  </div>
                </div>
              </div>
              <div className="me-8 flex flex-col place-content-center">
                <Icon.ArrowRight />
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

CardExpenseBreakdown.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      category: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      percentage: PropTypes.number.isRequired,
      icon: PropTypes.node.isRequired,
      arrow: PropTypes.node.isRequired,
    }),
  ).isRequired,
};

export default CardExpenseBreakdown;
