// @ts-nocheck
import React from 'react';
import iconMap from 'components/IconMap';
import { Avatar, Menu } from 'antd';
import defaultAvatarIcon from 'common/img/default_avatar.png';
import { useSelector } from 'umi';
const { SubMenu, Divider, Item } = Menu;

const CommonHeader = ({ Header, collapse, changeCollapse }) => {
  const { userInfo } = useSelector((state) => state.user);
  const MenuTitle = (
    <>
      <span>{userInfo.userName}</span>
      <Avatar
        style={{ marginLeft: 0 }}
        src={userInfo.avatar || defaultAvatarIcon}
      />
    </>
  );

  //- 用户退出按钮点击
  const signOut = () => {
    sessionStorage.clear();
    window.location.href = '/users/login';
  };
  
  const menuItems = [
    {
      key: '1',                    // 对应 SubMenu 的 key
      label: MenuTitle,             // 对应 SubMenu 的 title
      children: [
        { type: 'divider' },        // 对应 <Divider />
        {
          key: '4',                  // 对应 Item 的 key
          icon: iconMap.signOut,     // 对应 Item 的 icon
          onClick: signOut,          // 对应 Item 的 onClick
          label: <span>退出</span>,   // 对应 Item 内的内容
        },
      ],
    },
  ];

  return (
    <Header className="header-wrapper">
      <div className="button" onClick={changeCollapse}>
        {collapse ? iconMap.rightArrow : iconMap.leftArrow}
      </div>
      <Menu mode="horizontal" items={menuItems} />
    </Header>
  );
};

export default CommonHeader;
