import PropTypes from "prop-types";
import Card from "../Elements/Card";

function CardUpcomingBill({ bills }) {
  return (
    <Card
      title="Upcoming Bill"
      link="/bills"
      desc={
        <div className="flex h-full flex-col justify-around">
          {bills.map((bill) => (
            <div
              key={bill.id}
              className="flex justify-between gap-3 py-3"
            >
              <div className="flex min-w-0">
                <div className="flex shrink-0 flex-col rounded-lg bg-special-bg p-4">
                  <span className="text-xs">{bill.month}</span>
                  <span className="text-2xl font-bold">{bill.date}</span>
                </div>
                <div className="ms-4 min-w-0 sm:ms-10">
                  <div className="flex items-center gap-2">
                    {bill.icon}
                    <span className="truncate font-bold">{bill.name}</span>
                  </div>
                  <p className="text-xs text-gray-02">
                    Last Charge - {bill.lastCharge}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center">
                <span className="rounded-lg border border-gray-05 px-4 py-2 font-bold">
                  ${bill.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

CardUpcomingBill.propTypes = {
  bills: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      month: PropTypes.string.isRequired,
      lastCharge: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      icon: PropTypes.node.isRequired,
    }),
  ).isRequired,
};

export default CardUpcomingBill;
