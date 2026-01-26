import React from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const ServerError: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Result
        status="500"
        title="500"
        subTitle="Xin lỗi, hệ thống đang gặp sự cố. Vui lòng thử lại sau."
        extra={
          <Button type="primary" onClick={() => navigate("/")}>
            Về trang chủ
          </Button>
        }
      />
    </div>
  );
};

export default ServerError;
