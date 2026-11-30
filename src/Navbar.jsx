import cartIcon from "./assets/images/cart.svg";
import React from "react";
import { Link } from "react-router-dom";
import {
  DesktopOutlined,
  FileOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Layout, Menu, theme } from "antd";
const { Header, Content, Footer, Sider } = Layout;
const layoutStyle = {
  position: "relative",
  minHeight: 360,
};
const siderStyle = {
  position: "absolute",
  top: 0,
  bottom: 0,
  insetInlineStart: 0,
  zIndex: 10,
};
const items = [
  PieChartOutlined,
  DesktopOutlined,
  TeamOutlined,
  FileOutlined,
].map((icon, index) => ({
  key: String(index + 1),
  icon: React.createElement(icon),
  label: `Home`, //figure out how to add other nav links
}));

export function Navbar({ count, search, setSearch, inputStatus }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const currentYear = new Date().getFullYear();
  const handleUserInput = (e) => {
    setSearch(e.target.value);
  };
  const checkInput = () => {
    if (!inputStatus) {
      return (
        <input
          onChange={handleUserInput}
          type="text"
          className="searchBox"
          placeholder="search for items"
          value={search === undefined ? "" : search}
        />
      );
    }
  };
  return (
    <>
      <Layout style={layoutStyle}>
        <Sider
          collapsible
          collapsed={collapsed}
          collapsedWidth="0"
          style={siderStyle}
          trigger={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onCollapse={setCollapsed}
        >
          <div className="demo-logo-vertical" />
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={items}
          />
        </Sider>
        <Layout>
          <Header
            style={{
              padding: 0,
              background: colorBgContainer,
            }}
          />
          <Content style={{ margin: "24px 16px 0" }}>
            <div
              style={{
                padding: 24,
                minHeight: 240,
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
              }}
            ></div>
          </Content>
          <Footer style={{ textAlign: "center" }}>
            BIMA FOODS©{currentYear}
          </Footer>
        </Layout>
      </Layout>
    </>
  );
}
