import { useGetData } from "../../hooks/dashboard";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import styles from "./dashboard.module.scss";
import { useEffect } from "react";
import { Navbar } from "../../components/Navbar";
import { Spin, Card, Typography, Row, Col, Statistic, Button } from "antd";
import { TrophyOutlined, CloseCircleOutlined, MinusOutlined, PlayCircleOutlined } from "@ant-design/icons";

const { Title } = Typography;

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
          <Card className={styles.statsCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <Title level={2} style={{ margin: 0 }}>
                Game Statistics
              </Title>
              <Button
                type="default"
                // icon={<PlayCircleOutlined />}
                onClick={() => navigate("/tic-tac-toe")}
                size="large"
              >
                Play
              </Button>
            </div>
            <Row gutter={[16, 16]} justify="center">
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic
                    title="Wins"
                    value={data.stats.wins}
                    // prefix={<TrophyOutlined style={{ color: '#52c41a' }} />}
                    valueStyle={{ color: '#52c41a' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic
                    title="Losses"
                    value={data.stats.losses}
                    // prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
                    valueStyle={{ color: '#ff4d4f' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic
                    title="Draws"
                    value={data.stats.draws}
                    // prefix={<MinusOutlined style={{ color: '#faad14' }} />}
                    valueStyle={{ color: '#faad14' }}
                  />
                </Card>
              </Col>
            </Row>
          </Card>
        )}
        {isError && (
          <Card>
            <Title level={3} style={{ textAlign: 'center', color: '#ff4d4f' }}>
              Error loading statistics
            </Title>
          </Card>
        )}
      </div>
    </>
  );
};

export default Dashboard;
