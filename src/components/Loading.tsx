import React from "react";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

interface LoadingProps {
  fullScreen?: boolean;
  tip?: string;
}

const Loading: React.FC<LoadingProps> = ({
  fullScreen = false,
  tip = "Đang tải...",
}) => {
  const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;

  if (fullScreen) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          zIndex: 9999,
        }}
      >
        <Spin indicator={antIcon} tip={tip} size="large" />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
      <Spin indicator={antIcon} tip={tip} />
    </div>
  );
};

export default Loading;
