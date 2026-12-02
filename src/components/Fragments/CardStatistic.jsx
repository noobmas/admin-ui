import PropTypes from "prop-types";
import Card from "../Elements/Card";
import BarsDataset from "../Elements/BarsDataset";

function CardStatistic({ data }) {
  return (
    <Card
      title="Statistics"
      desc={
        <div className="min-w-0">
          <select
            aria-label="Statistics period"
            className="font-bold text-2xl"
            defaultValue="weekly"
          >
            <option value="weekly">Weekly Comparison</option>
          </select>
          <BarsDataset dataset={data} />
        </div>
      }
    />
  );
}

CardStatistic.propTypes = {
  data: PropTypes.shape({
    dataKey: PropTypes.string.isRequired,
    series: PropTypes.arrayOf(
      PropTypes.shape({
        dataKey: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        color: PropTypes.string.isRequired,
      }),
    ).isRequired,
    data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      date: PropTypes.string.isRequired,
      amountThisWeek: PropTypes.number.isRequired,
      amountLastWeek: PropTypes.number.isRequired,
    }),
    ).isRequired,
  }).isRequired,
};

export default CardStatistic;
