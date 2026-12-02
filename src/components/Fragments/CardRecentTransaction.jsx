import PropTypes from "prop-types";
import { useState } from "react";
import Card from "../Elements/Card";

function CardRecentTransaction({ data }) {
  const [active, setActive] = useState("All");
  const filteredData =
    active === "All" ? data : data.filter((item) => item.type === active);

  return (
    <Card
      title="Recent Transactions"
      link="/transactions"
      desc={
        <>
          <div className="mb-4 flex">
            {["All", "Revenue", "Expense"].map((tab) => (
              <button
                key={tab}
                type="button"
                value={tab}
                aria-pressed={active === tab}
                onClick={() => setActive(tab)}
                className={`border-b-4 px-4 font-bold ${
                  active === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-01"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div>
            {filteredData.map((transaction) => (
              <div
                key={transaction.id}
                className="my-6 flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0">
                  <span className="flex shrink-0 flex-col place-content-center rounded-lg bg-special-bg px-3 py-3 text-gray-02">
                    {transaction.icon}
                  </span>
                  <div className="ms-4 min-w-0">
                    <p className="truncate text-xl font-bold">
                      {transaction.transactionName}
                    </p>
                    <p className="truncate text-gray-02">
                      {transaction.shopName}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xl font-bold text-gray-02">
                    ${transaction.amount}
                  </p>
                  <p className="text-gray-02">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      }
    />
  );
}

CardRecentTransaction.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      transactionName: PropTypes.string.isRequired,
      shopName: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      type: PropTypes.string.isRequired,
      icon: PropTypes.node.isRequired,
    }),
  ).isRequired,
};

export default CardRecentTransaction;
