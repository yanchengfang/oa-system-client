import React from 'react';
import logo from 'common/img/logo.png';
import { history, Link } from 'umi';
import iconMap from 'components/IconMap';

const SideBar = ({ Sider, Menu, collapse }) => {
  const pathname = history.location.pathname;
  const routeList = sessionStorage.getItem('routeList')
    ? JSON.parse(sessionStorage.getItem('routeList'))
    : [];
  const menuItems = routeList?.map((item) => (
    {
      key: item.route,
      label: (
        <Link to={item.route}>
          {iconMap[item.icon]}
          <span>{item.zhName}</span>
        </Link>
      ),
    }
  ));
  return (
    <Sider theme="light" className="side-bar" collapsed={collapse}>
      <div className="brand">
        <div className="logo">
          <img src={logo} alt="" />
          {!collapse && <h1>渡一教育</h1>}
        </div>
      </div>
      <div className="menu-container">
        <Menu mode="inline" selectedKeys={[pathname]} items={menuItems} />
      </div>
    </Sider>
  );
};

export default SideBar;
