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
  transactions,
} from "../../data";
import { goalService } from "../../services/dataservice.jsx";
import { AuthContext } from "../../context/authContext.jsx";
import AppSnackbar from "../../components/Elements/AppSnackbar.jsx";

function PageDashboard() {
  const [goals, setGoals] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const { logout } = useContext(AuthContext);

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const fetchGoals = useCallback(async () => {
    try {
      const data = await goalService();
      setGoals(data);
    } catch (error) {
      console.error("Gagal mengambil data goals:", error);
      setSnackbar({
        open: true,
        message: error?.msg ?? error?.message ?? "Gagal mengambil data goals.",
        severity: "error",
      });

      if (error?.status === 401) {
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
          <CardGoal data={goals} />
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
      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleCloseSnackbar}
      />
    </MainLayout>
  );
}

export default PageDashboard;
