import PropTypes from "prop-types";
import OverviewSVG from "../../assets/icons/Overview.svg?react";
import TransactionSVG from "../../assets/icons/Transaction.svg?react";
import BalanceSVG from "../../assets/icons/wallet.svg?react";
import BillSVG from "../../assets/icons/Bill.svg?react";
import ExpenseSVG from "../../assets/icons/Expencces.svg?react";
import GoalSVG from "../../assets/icons/Goal.svg?react";
import SettingSVG from "../../assets/icons/Settings.svg?react";
import DetailSVG from "../../assets/icons/Icon.svg?react";
import ChevronRightSVG from "../../assets/icons/chevrons-right.svg?react";
import LogoutSVG from "../../assets/icons/Icon2.svg?react";
import AdobeSVG from "../../Logo/Adobe.svg?react";
import FigmaSVG from "../../Logo/Figma.svg?react";
import FoodSVG from "../../Logo/Food.svg?react";
import GamepadSVG from "../../Logo/gamepad-2.svg?react";
import HouseSVG from "../../Logo/Housing.svg?react";
import MovieSVG from "../../Logo/Movie.svg?react";
import OtherSVG from "../../Logo/Others.svg?react";
import ShoppingSVG from "../../Logo/Shopping.svg?react";
import TransportSVG from "../../Logo/Trasnport.svg?react";
import ArrowRightSVG from "../../Logo/arrow-right.svg?react";
import ArrowDownSVG from "../../Logo/Downarrow.svg?react";
import ArrowUpSVG from "../../Logo/Uparrow.svg?react";
import MastercardSVG from "../../Logo/Mastercard-Logo.svg?react";
import VisaSVG from "../../Logo/Visa_Logo.svg?react";

const iconPropTypes = {
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  color: PropTypes.string,
};

const createIcon = (SVG) => {
  const IconComponent = ({ size = 24, color = "currentColor", ...props }) => (
    <SVG width={size} height={size} color={color} stroke={color} {...props} />
  );

  IconComponent.displayName = "Icon";
  IconComponent.propTypes = iconPropTypes;

  return IconComponent;
};

const Icon = {
  Overview: createIcon(OverviewSVG),
  Transaction: createIcon(TransactionSVG),
  Balance: createIcon(BalanceSVG),
  Bill: createIcon(BillSVG),
  Expense: createIcon(ExpenseSVG),
  Goal: createIcon(GoalSVG),
  Setting: createIcon(SettingSVG),
  Detail: createIcon(DetailSVG),
  ChevronRight: createIcon(ChevronRightSVG),
  Logout: createIcon(LogoutSVG),
  Adobe: createIcon(AdobeSVG),
  Figma: createIcon(FigmaSVG),
  Food: createIcon(FoodSVG),
  Gamepad: createIcon(GamepadSVG),
  House: createIcon(HouseSVG),
  Movie: createIcon(MovieSVG),
  Other: createIcon(OtherSVG),
  Shopping: createIcon(ShoppingSVG),
  Transport: createIcon(TransportSVG),
  ArrowRight: createIcon(ArrowRightSVG),
  ArrowDown: createIcon(ArrowDownSVG),
  ArrowUp: createIcon(ArrowUpSVG),
  Mastercard: createIcon(MastercardSVG),
  Visa: createIcon(VisaSVG),
};

export default Icon;
