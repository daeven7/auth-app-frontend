import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { ReactNode, useEffect, useState } from "react";
import { Spin } from "antd";
import { CONSTANTS } from "../../utils/constants.utils";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);
  const [isChecking, setIsChecking] = useState(true);
  
  useEffect(() => {
    // Check if we have tokens in localStorage
    const hasAccessToken = localStorage.getItem(CONSTANTS.ACCESS_TOKEN_NAME);
    const hasRefreshToken = localStorage.getItem(CONSTANTS.REFRESH_TOKEN_NAME);
    
    // If we have tokens but not authenticated, wait a bit for auth check to complete
    if (hasAccessToken && hasRefreshToken && !isAuthenticated && !loading) {
      const timer = setTimeout(() => {
        setIsChecking(false);
      }, 2000); // Wait 2 seconds for auth check to complete
      
      return () => clearTimeout(timer);
    } else {
      setIsChecking(false);
    }
  }, [isAuthenticated, loading]);
  
  // Show loading spinner while checking authentication
  if (loading || isChecking) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <Spin size="large" />
      </div>
    );
  }
  
  console.log("ProtectedRoute - isAuthenticated:", isAuthenticated);
  if (!isAuthenticated) {
    // user is not authenticated
    console.log("user is not authenticated");
    return <Navigate to="/" replace />;
  }
  return children;
};

export default ProtectedRoute;
