import PropTypes from "prop-types";
import { BarChart } from "@mui/x-charts/BarChart";
import * as React from "react";
import { ThemeContext } from "../../context/themeContext.jsx";

const valueFormatter = (value) =>
  value == null ? "" : value.toLocaleString("en-US");

const chartSetting = {
  height: 300,
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 50,
    },
  ],
  grid: {
    horizontal: true,
  },
  sx: {
    "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
      fill: "#9F9F9F",
    },
    "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
      fill: "#9F9F9F",
    },
  },
};

function BarsDataset({ dataset }) {
  const { theme } = React.useContext(ThemeContext);

  return (
    <BarChart
      dataset={dataset.data}
      xAxis={[{ scaleType: "band", dataKey: dataset.dataKey }]}
      series={dataset.series.map((series) => ({
        ...series,
        color:
          series.dataKey === "amountLastWeek" ? theme.color : series.color,
        valueFormatter,
      }))}
      {...chartSetting}
    />
  );
}

BarsDataset.propTypes = {
  dataset: PropTypes.shape({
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

export default BarsDataset;
