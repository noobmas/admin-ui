import PropTypes from "prop-types";
import CircularProgress from "@mui/material/CircularProgress";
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
  const isLoading = !data || Object.keys(data).length === 0;
  const apiTargetAmount = Number(data?.targetAmount ?? data?.target_amount);
  const targetAmount =
    Number.isFinite(apiTargetAmount) && apiTargetAmount > 0
      ? apiTargetAmount
      : 20000;
  const presentAmount = 12000;
  const chartValue = isLoading
    ? 0
    : targetAmount > 0
      ? (presentAmount / targetAmount) * 100
      : 0;
  const goalMonth =
    data?.month != null && data?.year != null
      ? new Date(Number(data.year), Number(data.month) - 1).toLocaleDateString(
          "en-US",
          { month: "short" },
        )
      : "";
  const goalDate = goalMonth ? `${goalMonth}, ${data.year}` : "";

  const chartData = isLoading ? null : (
    <div className="p-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className="me-4 text-2xl font-bold">
            ${targetAmount.toLocaleString()}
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
                ${presentAmount.toLocaleString()}
              </div>
            </div>
          </div>
          <div className="flex text-gray-01">
            <Icon.Target aria-hidden="true" />
            <div className="ms-2">
              <div>This Month Target</div>
              <div className="text-xl font-bold text-black">
                ${targetAmount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
        <div className="ms-4 min-w-0 flex-1 text-center">
          <CompositionExample data={chartValue} />
          <div className="flex justify-between gap-1">
            <span className="text-gray-03">$0</span>
            <span className="text-2xl font-bold">
              ${formatCompactAmount(presentAmount)}
            </span>
            <span className="text-gray-03">
              ${formatCompactAmount(targetAmount)}
            </span>
          </div>
          <div className="mt-2">Target vs Achievement</div>
        </div>
      </div>
    </div>
  );

  return (
    <Card
      title="Goals"
      desc={
        isLoading ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center text-primary">
            <CircularProgress color="inherit" size={50} enableTrackSlot />
            Loading Data
          </div>
        ) : (
          chartData
        )
      }
    />
  );
}

CardGoal.propTypes = {
  data: PropTypes.shape({
    targetAmount: PropTypes.number,
    presentAmount: PropTypes.number,
    target_amount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    present_amount: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    month: PropTypes.number,
    year: PropTypes.number,
  }).isRequired,
};

export default CardGoal;
