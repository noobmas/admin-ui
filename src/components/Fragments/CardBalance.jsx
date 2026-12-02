import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Card from "../Elements/Card";
import DotsMobileStepper from "../Elements/DotsMobileStepper";
import Icon from "../Elements/Icons.jsx";

function CardBalance({ data }) {
  return (
    <Card
      title="Total Balance"
      desc={
        <DotsMobileStepper
          data={data.map((item) => (
            <div key={item.id} className="p-2">
              <div className="flex justify-between">
                <div className="text-2xl font-bold">${item.balance}</div>
                <Link to="/balance">All account</Link>
              </div>
              <div className="my-4 border-b border-gray-05" />
              <div className="flex justify-between rounded-md bg-primary p-4 text-white">
                <div>
                  Account Type
                  <br />
                  <span className="text-xl font-bold">{item.accountType}</span>
                  <br />
                  {item.accountNumber}
                </div>
                <div className="flex flex-col justify-between">
                  <div className="ms-auto text-transparent">{item.logo}</div>
                  <div className="flex">
                    <span className="me-2 text-xl font-bold">
                      ${item.balance}
                    </span>
                    <div className="rounded-full bg-white text-primary">
                      <Icon.ArrowUpRight width={18} height={18} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        />
      }
    />
  );
}

CardBalance.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      balance: PropTypes.number.isRequired,
      accountType: PropTypes.string.isRequired,
      accountNumber: PropTypes.string.isRequired,
      logo: PropTypes.node.isRequired,
    }),
  ).isRequired,
};

export default CardBalance;