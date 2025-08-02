// import { Navigate } from "react-router-dom";
// import { useAppSelector } from "../../store/hooks";
// import { ReactNode, useEffect, useState } from "react";
// import { Spin } from "antd";
// import { CONSTANTS } from "../../utils/constants.utils";

// const ProtectedRoute = ({ children }: { children: ReactNode }) => {
//   const { isAuthenticated, loading } = useAppSelector((state) => state.auth);
//   const [isChecking, setIsChecking] = useState(true);
  
//   useEffect(() => {
//     // Check if we have tokens in localStorage
//     const hasAccessToken = localStorage.getItem(CONSTANTS.ACCESS_TOKEN_NAME);
//     const hasRefreshToken = localStorage.getItem(CONSTANTS.REFRESH_TOKEN_NAME);
    
//     // If we have tokens but not authenticated, wait a bit for auth check to complete
//     if (hasAccessToken && hasRefreshToken && !isAuthenticated && !loading) {
//       const timer = setTimeout(() => {
//         setIsChecking(false);
//       }, 1000); // Wait 1 second for auth check to complete
      
//       return () => clearTimeout(timer);
//     } else {
//       setIsChecking(false);
//     }
//   }, [isAuthenticated, loading]);



//   // useEffect(() => {
//   //   const hasAccessToken = localStorage.getItem(CONSTANTS.ACCESS_TOKEN_NAME);
//   //   const hasRefreshToken = localStorage.getItem(CONSTANTS.REFRESH_TOKEN_NAME);
  
//   //   if (hasAccessToken && hasRefreshToken) {
//   //     if (!isAuthenticated && !loading) {
//   //       // only delay if Redux hasn’t caught up
//   //       const timer = setTimeout(() => setIsChecking(false), 2000);
//   //       return () => clearTimeout(timer);
//   //     }
//   //   } else {
//   //     setIsChecking(false);
//   //   }
//   // }, [isAuthenticated, loading]);
  
//   // Show loading spinner while checking authentication
//   if (loading || isChecking) {
//     return (
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'center', 
//         alignItems: 'center', 
//         height: '100vh' 
//       }}>
//         <Spin size="large" />
//       </div>
//     );
//   }
  
//   console.log("isAuthenticated in protected page", isAuthenticated);
//   if (!isAuthenticated) {
//     // user is not authenticated
//     console.log("user is not authenticated");
//     return <Navigate to="/" />;
//   }
//   return children;
// };

// export default ProtectedRoute;


import { Navigate } from "react-router-dom";
import { ReactNode, useState, useEffect } from "react";
import { Spin } from "antd";
import { useAuthCheck } from "../../hooks/useAuthCheck";
import { useAppSelector } from "../../store/hooks";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthCheck();
  const { loading } = useAppSelector((state) => state.auth);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Wait until Redux loading finishes, then stop checking
    if (!loading) {
      setChecking(false);
    }
  }, [loading]);

  if (loading || checking) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log("User not authenticated → redirecting");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
