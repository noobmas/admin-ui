import PropTypes from "prop-types";
import Card from "../Elements/Card";
import Icon from "../Elements/Icons.jsx";
import CompositionExample from "../Elements/CompositionExample";

const formatCompactAmount = (amount) =>
  amount >= 1000
    ? `${(amount / 1000).toLocaleString("en-US", {
        maximumFractionDigits: 1,
      })}K`
    : amount.toLocaleString();

function CardGoal({ data }) {
  const chartValue = (data.presentAmount / data.targetAmount) * 100;
  const goalMonth = new Date(data.year, data.month - 1).toLocaleDateString(
    "en-US",
    { month: "short" },
  );
  const goalDate = `${goalMonth}, ${data.year}`;

  return (
    <Card
      title="Goals"
      desc={
        <div className="p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="me-4 text-2xl font-bold">
                ${data.targetAmount.toLocaleString()}
              </span>
              <span className="box-border rounded-md bg-gray-05 p-2 text-gray-01">
                <Icon.Edit size={16} aria-hidden="true" />
              </span>
            </div>
            <div>{goalDate}</div>
          </div>
          <div className="my-4 border-b-2 border-gray-05" />
          <div className="flex justify-between gap-4">
            <div>
              <div className="mb-10 mt-3 flex text-gray-01">
                <Icon.Award aria-hidden="true" />
                <div className="ms-2">
                  <div>Target Achieved</div>
                  <div className="text-xl font-bold text-black">
                    ${data.presentAmount.toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex text-gray-01">
                <Icon.Target aria-hidden="true" />
                <div className="ms-2">
                  <div>This Month Target</div>
                  <div className="text-xl font-bold text-black">
                    ${data.targetAmount.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
            <div className="ms-4 min-w-0 flex-1 text-center">
              <CompositionExample data={chartValue} />
              <div className="flex justify-between gap-1">
                <span className="text-gray-03">$0</span>
                <span className="text-2xl font-bold">
                  ${formatCompactAmount(data.presentAmount)}
                </span>
                <span className="text-gray-03">
                  ${formatCompactAmount(data.targetAmount)}
                </span>
              </div>
              <div className="mt-2">Target vs Achievement</div>
            </div>
          </div>
        </div>
      }
    />
  );
}

CardGoal.propTypes = {
  data: PropTypes.shape({
    targetAmount: PropTypes.number.isRequired,
    presentAmount: PropTypes.number.isRequired,
    month: PropTypes.number.isRequired,
    year: PropTypes.number.isRequired,
  }).isRequired,
};

export default CardGoal;
