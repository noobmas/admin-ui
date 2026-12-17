import { useCallback, useContext, useEffect, useState } from "react";
import MainLayout from "../../components/Layouts/MainLayout";
import CardBalance from "../../components/Fragments/CardBalance";
import CardGoal from "../../components/Fragments/CardGoal";
import CardUpcomingBill from "../../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../../components/Fragments/CardRecentTransaction";
import CardStatistic from "../../components/Fragments/CardStatistic";
import CardExpenseBreakdown from "../../components/Fragments/CardExpenseBreakdown";
import {
  balances,
  bills,
  expensesBreakdowns,
  expensesStatistics,
  goals as sampleGoals,
  transactions,
} from "../../data";
import { goalService } from "../../services/dataservice.jsx";
import { AuthContext } from "../../context/authContext.jsx";

function PageDashboard() {
  const [goals, setGoals] = useState({});
  const { logout } = useContext(AuthContext);

  const fetchGoals = useCallback(async () => {
    try {
      const data = await goalService();
      setGoals(data);
    } catch (error) {
      console.error("Gagal mengambil data goals:", error);

      if (error.status === 401) {
        logout();
      }
    }
  }, [logout]);

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  if (import.meta.env.DEV) {
    console.log(goals);
  }

  console.log("Transactions:", transactions);

  return (
    <MainLayout>
      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[repeat(20,minmax(0,1fr))]">
        <div className="sm:col-span-7">
          <CardBalance data={balances} />
        </div>
        <div className="sm:col-span-7">
          <CardGoal data={sampleGoals} />
        </div>
        <div className="sm:col-span-6">
          <CardUpcomingBill bills={bills} />
        </div>
        <div className="sm:col-span-6 sm:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>
        <div className="sm:col-span-[14]">
          <CardStatistic data={expensesStatistics} />
        </div>
        <div className="sm:col-span-[14]">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>
      </div>
    </MainLayout>
  );
}

export default PageDashboard;
