import { useGetData } from "../../hooks/dashboard";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import styles from "./dashboard.module.scss";
import { useEffect } from "react";
import { Navbar } from "../../components/Navbar";
import { Spin } from "antd";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  
  const { data, isSuccess, isLoading, isError, error } = useGetData(
    Boolean(isAuthenticated)
  );

  console.log("data in dashboard", data);
  
  useEffect(() => {
    if (isError) {
      let e = error as AxiosError;
      if (e?.response?.status == 401) {
        dispatch(logout());
        navigate("/");
      }
    }
  }, [isError, error, dispatch, navigate]);

  return (
    <>
      <Navbar />
      <div className={styles.dashboard}>
        <Spin spinning={isLoading} fullscreen />
        {isSuccess && data?.stats && (
          <div>
            <h1>Game Statistics</h1>
            <p>Wins: {data.stats.wins}</p>
            <p>Losses: {data.stats.losses}</p>
            <p>Draws: {data.stats.draws}</p>
          </div>
        )}
        {isError && <h1>Error</h1>}
      </div>
    </>
  );
};

export default Dashboard;
