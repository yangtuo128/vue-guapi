<template>
  <div class="message">
    <!-- 顶部导航 -->
    <div class="message-header">
      <h1>消息中心</h1>
      <div class="header-buttons">
        <button @click="clearMessages" class="header-btn">清理</button>
        <button @click="managePermissions" class="header-btn">管理</button>
        <button @click="goToSearchHistory" class="header-btn">搜索历史</button>
      </div>
    </div>

    <!-- 消息分类标签 -->
    <div class="message-tabs">
      <button 
        v-for="(tab, index) in tabs" 
        :key="index"
        :class="['tab-btn', { active: activeTab === index }]"
        @click="activeTab = index"
      >
        {{ tab.name }}
      </button>
    </div>

    <!-- 消息列表 -->
    <div class="message-list">
      <!-- 已结束的聊天框 -->
      <div class="ended-chats" v-if="activeTab === 0">
        <h2 class="section-title">已结束的聊天</h2>
        <div 
          v-for="chat in endedChats" 
          :key="chat.id"
          class="chat-item"
        >
          <div class="chat-avatar">
            <img :src="chat.avatar" alt="{{ chat.name }}">
          </div>
          <div class="chat-info">
            <div class="chat-header">
              <h3 class="chat-name">{{ chat.name }}</h3>
              <span class="chat-time">{{ chat.time }}</span>
            </div>
            <p class="chat-last-message">{{ chat.lastMessage }}</p>
          </div>
          <div class="chat-status">
            <span class="status ended">已结束</span>
          </div>
        </div>
      </div>

      <!-- 最近的消息 -->
      <div class="recent-messages" v-else>
        <h2 class="section-title">最近消息</h2>
        <div 
          v-for="message in recentMessages" 
          :key="message.id"
          class="message-item"
        >
          <div class="message-avatar">
            <img :src="message.avatar" alt="{{ message.sender }}">
          </div>
          <div class="message-content">
            <div class="message-header">
              <h3 class="message-sender">{{ message.sender }}</h3>
              <span class="message-time">{{ message.time }}</span>
            </div>
            <p class="message-text">{{ message.text }}</p>
            <span v-if="message.unread" class="unread-badge">{{ message.unread }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 0, // 0: 订单动态, 1: 粉丝福利, 2: 服务提醒
      tabs: [
        { name: '订单动态' },
        { name: '粉丝福利' },
        { name: '服务提醒' }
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
      ]
    };
  },
  methods: {
    clearMessages() {
      // 清理消息的逻辑
      alert('消息已清理');
    },
    managePermissions() {
      // 管理消息权限的逻辑
      alert('消息权限管理');
    },
    goToSearchHistory() {
      // 跳转到搜索历史页面
      this.$router.push({ name: 'search-history' });
    }
  }
};
</script>

<style lang="scss" scoped>
.message {
  padding-top: 30px; // 为顶部导航留出空间
  min-height: 100vh;
  background-color: #f5f5f5;
}

.message-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 30px;
  background-color: #00c98c;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  z-index: 100;

  h1 {
    font-size: 16px;
    font-weight: normal;
    margin: 0;
  }

  .header-buttons {
    display: flex;
    gap: 10px;
  }

  .header-btn {
    background-color: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 12px;
    cursor: pointer;

    &:hover {
      background-color: rgba(255, 255, 255, 0.3);
    }
  }
}

.message-tabs {
  background-color: white;
  display: flex;
  margin-top: 30px;
  border-bottom: 1px solid #eee;

  .tab-btn {
    flex: 1;
    padding: 12px 0;
    border: none;
    background-color: transparent;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    border-bottom: 2px solid transparent;

    &.active {
      color: #00c98c;
      border-bottom-color: #00c98c;
    }
  }
}

.message-list {
  padding: 10px;
}

.section-title {
  font-size: 14px;
  color: #999;
  margin: 15px 0 10px 0;
  padding-left: 5px;
}

.chat-item {
  background-color: white;
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.chat-avatar {
  margin-right: 12px;

  img {
    width: 48px;
    height: 48px;
    border-radius: 50%;
  }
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
}

.chat-last-message {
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

.status {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.status.ended {
  background-color: #f5f5f5;
  color: #999;
}

.message-item {
  background-color: white;
  display: flex;
  align-items: flex-start;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
}

.message-avatar {
  margin-right: 12px;
  margin-top: 2px;

  img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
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
}

.message-text {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.4;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.unread-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #ff4444;
  color: white;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 16px;
  text-align: center;
}
</style>