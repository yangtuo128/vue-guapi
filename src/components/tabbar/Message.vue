<template>
  <div class="message-container">
    <!-- 顶部导航栏 -->
    <div class="message-header">
      <h1 class="header-title">消息中心</h1>
      <div class="header-actions">
        <button @click="clearAllMessages" class="action-btn">清理</button>
        <button @click="manageMessageSettings" class="action-btn">管理</button>
        <button @click="navigateToSearchHistory" class="action-btn">搜索历史</button>
      </div>
    </div>

    <!-- 消息分类标签 -->
    <div class="message-tabs">
      <button 
        v-for="(tab, index) in messageTabs" 
        :key="index"
        :class="['tab-button', { 'active-tab': currentTab === index }]"
        @click="switchTab(index)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 消息列表内容 -->
    <div class="message-content">
      <!-- 已结束的聊天 -->
      <div v-if="currentTab === 0" class="chat-section">
        <h2 class="section-title">已结束的聊天</h2>
        <div 
          v-for="chat in endedChats" 
          :key="chat.id"
          class="chat-item"
        >
          <div class="chat-avatar">
            <img :src="chat.avatar" alt="{{ chat.name }}" class="avatar-image">
          </div>
          <div class="chat-info">
            <div class="chat-header">
              <h3 class="chat-name">{{ chat.name }}</h3>
              <span class="chat-time">{{ chat.time }}</span>
            </div>
            <p class="last-message">{{ chat.lastMessage }}</p>
          </div>
          <div class="chat-status">
            <span class="status-indicator ended">已结束</span>
          </div>
        </div>
      </div>

      <!-- 最近消息 -->
      <div v-else-if="currentTab === 1" class="message-section">
        <h2 class="section-title">最近消息</h2>
        <div 
          v-for="message in recentMessages" 
          :key="message.id"
          class="message-item"
        >
          <div class="message-avatar">
            <img :src="message.avatar" alt="{{ message.sender }}" class="avatar-image">
          </div>
          <div class="message-details">
            <div class="message-header">
              <h3 class="message-sender">{{ message.sender }}</h3>
              <span class="message-time">{{ message.time }}</span>
            </div>
            <p class="message-text">{{ message.text }}</p>
            <span v-if="message.unread > 0" class="unread-badge">{{ message.unread }}</span>
          </div>
        </div>
      </div>

      <!-- 服务提醒 -->
      <div v-else-if="currentTab === 2" class="notification-section">
        <h2 class="section-title">服务提醒</h2>
        <div 
          v-for="notification in serviceNotifications" 
          :key="notification.id"
          class="notification-item"
        >
          <div class="notification-icon">
            <span class="icon-circle">{{ notification.icon }}</span>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3 class="notification-title">{{ notification.title }}</h3>
              <span class="notification-time">{{ notification.time }}</span>
            </div>
            <p class="notification-description">{{ notification.description }}</p>
          </div>
          <span v-if="notification.unread" class="unread-indicator"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MessageCenter',
  data() {
    return {
      currentTab: 0,
      messageTabs: [
        { label: '订单动态' },
        { label: '粉丝福利' },
        { label: '服务提醒' }
      ],
      endedChats: [
        { 
          id: 1, 
          name: '订单客服', 
          avatar: 'https://picsum.photos/seed/chat1/48/48', 
          lastMessage: '您的订单已发货，请注意查收', 
          time: '2023-10-01 14:30' 
        },
        { 
          id: 2, 
          name: '活动专员', 
          avatar: 'https://picsum.photos/seed/chat2/48/48', 
          lastMessage: '您参与的活动已结束，感谢您的支持', 
          time: '2023-09-28 09:15' 
        }
      ],
      recentMessages: [
        { 
          id: 1, 
          sender: '系统通知', 
          avatar: 'https://picsum.photos/seed/sys1/48/48', 
          text: '您的账户已成功升级为VIP会员', 
          time: '2023-10-05 16:45', 
          unread: 1 
        },
        { 
          id: 2, 
          sender: '粉丝福利官', 
          avatar: 'https://picsum.photos/seed/fan1/48/48', 
          text: '恭喜您获得100积分奖励', 
          time: '2023-10-05 14:20', 
          unread: 0 
        },
        { 
          id: 3, 
          sender: '客服小助手', 
          avatar: 'https://picsum.photos/seed/support1/48/48', 
          text: '您的问题已收到，我们将尽快为您处理', 
          time: '2023-10-04 20:10', 
          unread: 2 
        }
      ],
      serviceNotifications: [
        { 
          id: 1, 
          title: '账户安全提醒', 
          description: '您的账户在新设备上登录，如非本人操作请及时修改密码', 
          time: '2023-10-05 10:30', 
          icon: '🔒', 
          unread: true 
        },
        { 
          id: 2, 
          title: '功能更新通知', 
          description: '我们已优化了消息推送功能，现在可以更及时地收到通知', 
          time: '2023-10-04 18:20', 
          icon: '📱', 
          unread: false 
        }
      ]
    };
  },
  methods: {
    switchTab(index) {
      this.currentTab = index;
    },
    clearAllMessages() {
      // 清理消息的逻辑
      if (confirm('确定要清理所有消息吗？')) {
        this.endedChats = [];
        this.recentMessages = [];
        this.serviceNotifications = [];
        alert('所有消息已清理');
      }
    },
    manageMessageSettings() {
      // 管理消息设置的逻辑
      alert('消息设置管理功能开发中...');
    },
    navigateToSearchHistory() {
      // 跳转到搜索历史页面
      this.$router.push({ name: 'search-history' });
    }
  }
};
</script>

<style lang="scss" scoped>
.message-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-top: 48px; // 为固定顶部导航栏留出空间
}

.message-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 48px;
  background-color: #00c98c;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  .header-title {
    font-size: 18px;
    font-weight: 500;
    margin: 0;
  }

  .header-actions {
    display: flex;
    gap: 8px;
  }

  .action-btn {
    background-color: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: rgba(255, 255, 255, 0.3);
    }
  }
}

.message-tabs {
  background-color: white;
  display: flex;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 16px;

  .tab-button {
    flex: 1;
    padding: 12px 0;
    border: none;
    background-color: transparent;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.3s ease;
    border-bottom: 2px solid transparent;

    &:hover {
      color: #00c98c;
    }

    &.active-tab {
      color: #00c98c;
      border-bottom-color: #00c98c;
      font-weight: 500;
    }
  }
}

.message-content {
  padding: 0 16px 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  color: #333;
}

/* 聊天项目样式 */
.chat-section {
  background-color: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.chat-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.chat-avatar {
  margin-right: 12px;
}

.avatar-image {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.chat-info {
  flex: 1;
  min-width: 0;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.chat-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-time {
  font-size: 12px;
  color: #999;
  margin-left: 8px;
}

.last-message {
  font-size: 13px;
  color: #666;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-status {
  margin-left: 12px;
}

.status-indicator {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-indicator.ended {
  background-color: #f5f5f5;
  color: #999;
}

/* 消息项目样式 */
.message-section {
  background-color: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.message-item {
  display: flex;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  position: relative;

  &:last-child {
    border-bottom: none;
  }
}

.message-avatar {
  margin-right: 12px;
  margin-top: 2px;
}

.message-details {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
  position: static;
  background-color: transparent;
  padding: 0;
  box-shadow: none;
}

.message-sender {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-left: 8px;
}

.message-text {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.unread-badge {
  position: absolute;
  top: 12px;
  right: 0;
  background-color: #ff4d4f;
  color: white;
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 8px;
  min-width: 16px;
  text-align: center;
}

/* 通知项目样式 */
.notification-section {
  background-color: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.notification-item {
  display: flex;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  position: relative;

  &:last-child {
    border-bottom: none;
  }
}

.notification-icon {
  margin-right: 12px;
  margin-top: 2px;
}

.icon-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #f0f9ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.notification-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.notification-time {
  font-size: 12px;
  color: #999;
  margin-left: 8px;
}

.notification-description {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.unread-indicator {
  position: absolute;
  top: 16px;
  right: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #ff4d4f;
}
</style>