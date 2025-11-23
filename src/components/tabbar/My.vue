<template>
  <div class="my-page">
    <!-- 顶部个人信息 -->
    <div class="personal-info">
      <div class="avatar-wrapper">
        <img :src="userInfo.avatar" alt="头像" class="avatar" @click="changeAvatar">
      </div>
      <div class="user-details">
        <div class="name-section">
          <span class="user-name">{{ userInfo.nickname }}</span>
          <span class="edit-icon" @click="editNickname">✏️</span>
        </div>
        <div class="level-section">
          <span class="level-badge" :class="userInfo.level.toLowerCase()">{{ userInfo.level }}</span>
          <span class="score-info">{{ userInfo.score }}/{{ getNextLevelScore(userInfo.level) }}分</span>
        </div>
        <div class="address-section">
          <span class="address-icon">📍</span>
          <span class="address-text">{{ userInfo.address || '未设置地址' }}</span>
          <span class="edit-icon" @click="editAddress">✏️</span>
        </div>
      </div>
    </div>

    <!-- 功能菜单 -->
    <div class="function-menu">
      <div class="menu-item" @click="viewConsumption">
        <span class="menu-icon">💰</span>
        <span class="menu-text">消费记录</span>
        <span class="menu-arrow">></span>
      </div>
      <div class="menu-item" @click="viewLevelDetails">
        <span class="menu-icon">🎖️</span>
        <span class="menu-text">会员等级</span>
        <span class="menu-arrow">></span>
      </div>
      <div class="menu-item" @click="editPassword">
        <span class="menu-icon">🔒</span>
        <span class="menu-text">修改密码</span>
        <span class="menu-arrow">></span>
      </div>
      <div class="menu-item" @click="viewRecentVisits">
        <span class="menu-icon">📚</span>
        <span class="menu-text">最近访问</span>
        <span class="menu-arrow">></span>
      </div>
    </div>

    <!-- 最近访问 -->
    <div class="recent-visits" v-if="recentVisits.length > 0">
      <div class="section-title">
        <span>最近访问</span>
        <span class="clear-btn" @click="clearRecentVisits">清空</span>
      </div>
      <div class="visit-list">
        <div 
          class="visit-item" 
          v-for="item in recentVisits" 
          :key="item.id"
          @click="goToBook(item.id)"
        >
          <img :src="item.cover" alt="封面" class="book-cover">
          <div class="book-info">
            <h3 class="book-title">{{ item.title }}</h3>
            <p class="book-author">{{ item.author }}</p>
            <p class="visit-time">{{ item.visitTime }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 会员等级详情弹窗 -->
    <div class="modal" v-if="showLevelModal" @click="closeLevelModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>会员等级说明</h2>
          <span class="close-btn" @click="closeLevelModal">×</span>
        </div>
        <div class="level-list">
          <div 
            class="level-item" 
            v-for="level in levelConfig" 
            :key="level.name"
            :class="{ active: level.name === userInfo.level }"
          >
            <div class="level-header">
              <span class="level-icon">{{ level.icon }}</span>
              <div class="level-details">
                <h3>{{ level.name }}</h3>
                <p>所需积分：{{ level.minScore }}分</p>
              </div>
              <span v-if="level.name === userInfo.level" class="current-tag">当前等级</span>
            </div>
            <div class="level-benefits">
              <ul>
                <li v-for="(benefit, index) in level.benefits" :key="index">
                  <span class="benefit-icon">✓</span>
                  <span>{{ benefit }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 修改昵称弹窗 -->
    <div class="modal" v-if="showNicknameModal" @click="closeNicknameModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>修改昵称</h2>
          <span class="close-btn" @click="closeNicknameModal">×</span>
        </div>
        <div class="modal-body">
          <input 
            type="text" 
            class="nickname-input" 
            v-model="newNickname"
            placeholder="请输入新昵称"
          >
          <div class="suggestions" v-if="nicknameSuggestions.length > 0">
            <p>智能推荐：</p>
            <div class="suggestion-list">
              <span 
                class="suggestion-item" 
                v-for="(suggestion, index) in nicknameSuggestions" 
                :key="index"
                @click="selectNickname(suggestion)"
              >
                {{ suggestion }}
              </span>
            </div>
          </div>
          <button class="generate-btn" @click="generateNickname">生成昵称</button>
        </div>
        <div class="modal-footer">
          <button class="cancel-btn" @click="closeNicknameModal">取消</button>
          <button class="confirm-btn" @click="saveNickname" :disabled="!newNickname.trim()">确认</button>
        </div>
      </div>
    </div>

    <!-- 修改地址弹窗 -->
    <div class="modal" v-if="showAddressModal" @click="closeAddressModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>修改地址</h2>
          <span class="close-btn" @click="closeAddressModal">×</span>
        </div>
        <div class="modal-body">
          <input 
            type="text" 
            class="address-input" 
            v-model="newAddress"
            placeholder="请输入新地址"
          >
        </div>
        <div class="modal-footer">
          <button class="cancel-btn" @click="closeAddressModal">取消</button>
          <button class="confirm-btn" @click="saveAddress" :disabled="!newAddress.trim()">确认</button>
        </div>
      </div>
    </div>

    <!-- 修改密码弹窗 -->
    <div class="modal" v-if="showPasswordModal" @click="closePasswordModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>修改密码</h2>
          <span class="close-btn" @click="closePasswordModal">×</span>
        </div>
        <div class="modal-body">
          <input 
            type="password" 
            class="password-input" 
            v-model="oldPassword"
            placeholder="请输入旧密码"
          >
          <input 
            type="password" 
            class="password-input" 
            v-model="newPassword1"
            placeholder="请输入新密码"
            @input="checkPasswordStrength"
          >
          <div class="password-strength" v-if="newPassword1">
            <div class="strength-bar">
              <div 
                class="strength-level" 
                :class="passwordStrength.level.toLowerCase()"
                :style="{ width: passwordStrength.width + '%' }"
              ></div>
            </div>
            <p class="strength-text">{{ passwordStrength.text }}</p>
          </div>
          <input 
            type="password" 
            class="password-input" 
            v-model="newPassword2"
            placeholder="请确认新密码"
          >
          <div class="password-match" v-if="newPassword2">
            <p :class="{ match: newPassword1 === newPassword2, mismatch: newPassword1 !== newPassword2 }">
              {{ newPassword1 === newPassword2 ? '密码一致' : '密码不一致' }}
            </p>
          </div>
        </div>
        <div class="modal-footer">
          <button class="cancel-btn" @click="closePasswordModal">取消</button>
          <button 
            class="confirm-btn" 
            @click="savePassword"
            :disabled="!oldPassword || !newPassword1 || !newPassword2 || newPassword1 !== newPassword2 || passwordStrength.level === '弱'"
          >
            确认
          </button>
        </div>
      </div>
    </div>

    <!-- 消费记录弹窗 -->
    <div class="modal" v-if="showConsumptionModal" @click="closeConsumptionModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>消费记录</h2>
          <span class="close-btn" @click="closeConsumptionModal">×</span>
        </div>
        <div class="consumption-summary">
          <p>总消费金额：<span class="total-amount">¥{{ totalConsumption }}</span></p>
          <p>总消费积分：<span class="total-score">{{ totalScore }}</span></p>
        </div>
        <div class="consumption-list">
          <div 
            class="consumption-item" 
            v-for="record in consumptionRecords" 
            :key="record.id"
          >
            <div class="record-info">
              <h3>{{ record.title }}</h3>
              <p>{{ record.date }}</p>
            </div>
            <div class="record-amount">
              <span class="amount">¥{{ record.amount }}</span>
              <span class="score">+{{ record.score }}分</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api/api.js'

export default {
  data() {
    return {
      // 用户信息
      userInfo: {
        avatar: 'https://picsum.photos/seed/user-avatar/100/100',
        nickname: '用户昵称',
        level: '普通会员',
        score: 350,
        address: '北京市朝阳区'
      },
      // 最近访问记录
      recentVisits: [],
      // 会员等级配置
      levelConfig: [
        { name: '普通会员', minScore: 0, icon: '👤', benefits: ['享受正常购物权益', '参与普通活动'] },
        { name: '白银会员', minScore: 500, icon: '🥈', benefits: ['每月领取50元代金券', '享受9.5折优惠', '优先参与活动'] },
        { name: '黄金会员', minScore: 1000, icon: '⭐', benefits: ['每月领取100元代金券', '享受9折优惠', '专属客服服务', '生日礼品'] },
        { name: '黑金会员', minScore: 10000, icon: '💎', benefits: ['免费入住任意酒店一次/年', '每月领取200元代金券', '享受8.5折优惠', '专属客户经理', '高端活动邀请', '定制礼品'] }
      ],
      // 消费记录
      consumptionRecords: [
        { id: 1, title: '购买图书《Vue.js实战》', date: '2023-10-15', amount: 50, score: 50 },
        { id: 2, title: '购买图书《JavaScript高级程序设计》', date: '2023-10-10', amount: 80, score: 80 },
        { id: 3, title: '购买图书《React Native开发指南》', date: '2023-09-25', amount: 70, score: 70 },
        { id: 4, title: '购买图书《Node.js实战》', date: '2023-09-18', amount: 60, score: 60 },
        { id: 5, title: '购买图书《Python编程：从入门到实践》', date: '2023-09-10', amount: 55, score: 55 }
      ],
      // 弹窗控制
      showLevelModal: false,
      showNicknameModal: false,
      showAddressModal: false,
      showPasswordModal: false,
      showConsumptionModal: false,
      showRecentVisitsModal: false,
      // 表单数据
      newNickname: '',
      newAddress: '',
      oldPassword: '',
      newPassword1: '',
      newPassword2: '',
      // 昵称推荐
      nicknameSuggestions: [],
      // 密码强度
      passwordStrength: { level: '弱', width: 33, text: '密码强度：弱' }
    };
  },
  computed: {
    // 总消费金额
    totalConsumption() {
      return this.consumptionRecords.reduce((total, record) => total + record.amount, 0).toFixed(2);
    },
    // 总消费积分
    totalScore() {
      return this.consumptionRecords.reduce((total, record) => total + record.score, 0);
    }
  },
  mounted() {
    // 从本地缓存加载最近访问记录
    this.loadRecentVisits();
    // 加载用户信息
    this.loadUserInfo();
  },
  methods: {
    // 获取下一等级所需积分
    getNextLevelScore(currentLevel) {
      const currentIndex = this.levelConfig.findIndex(level => level.name === currentLevel);
      if (currentIndex < this.levelConfig.length - 1) {
        return this.levelConfig[currentIndex + 1].minScore;
      }
      return this.userInfo.score;
    },
    // 查看消费记录
    viewConsumption() {
      this.showConsumptionModal = true;
    },
    // 查看会员等级详情
    viewLevelDetails() {
      this.showLevelModal = true;
    },
    // 修改密码
    editPassword() {
      this.showPasswordModal = true;
      this.oldPassword = '';
      this.newPassword1 = '';
      this.newPassword2 = '';
      this.passwordStrength = { level: '弱', width: 33, text: '密码强度：弱' };
    },
    // 查看最近访问
    viewRecentVisits() {
      this.showRecentVisitsModal = true;
    },
    // 加载用户信息
    async loadUserInfo() {
      try {
        const response = await api.get('/user/info');
        this.userInfo = response;
      } catch (error) {
        console.error('加载用户信息失败:', error);
        // 如果加载失败，使用默认数据
        alert('加载用户信息失败，使用默认数据');
      }
    },
    // 修改头像
    async changeAvatar() {
      try {
        // 这里可以添加头像上传逻辑
        const avatarUrl = 'https://picsum.photos/seed/user-avatar-new/100/100';
        const response = await api.put('/user/avatar', { avatar: avatarUrl });
        this.userInfo.avatar = response.avatar;
        alert('头像修改成功！');
      } catch (error) {
        console.error('修改头像失败:', error);
        alert('修改头像失败，请稍后重试');
      }
    },
    // 修改昵称
    editNickname() {
      this.showNicknameModal = true;
      this.newNickname = this.userInfo.nickname;
      this.nicknameSuggestions = [];
    },
    // 生成昵称
    generateNickname() {
      // 模拟AI生成昵称
      const adjectives = ['阳光', '快乐', '智慧', '勇敢', '善良', '可爱', '聪明', '活泼', '自信', '优雅'];
      const nouns = ['小天使', '小精灵', '小宝贝', '小勇士', '小智者', '小画家', '小音乐家', '小探险家', '小科学家', '小梦想家'];
      const suggestions = [];
      for (let i = 0; i < 5; i++) {
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        suggestions.push(`${adj}${noun}${Math.floor(Math.random() * 100)}`);
      }
      this.nicknameSuggestions = suggestions;
    },
    // 选择推荐昵称
    selectNickname(suggestion) {
      this.newNickname = suggestion;
    },
    // 保存昵称
    async saveNickname() {
      if (this.newNickname.trim()) {
        try {
          const response = await api.put('/user/info', { nickname: this.newNickname.trim() });
          this.userInfo.nickname = response.nickname;
          this.closeNicknameModal();
          alert('昵称修改成功！');
        } catch (error) {
          console.error('修改昵称失败:', error);
          alert('修改昵称失败，请稍后重试');
        }
      }
    },
    // 修改地址
    editAddress() {
      this.showAddressModal = true;
      this.newAddress = this.userInfo.address;
    },
    // 保存地址
    async saveAddress() {
      if (this.newAddress.trim()) {
        try {
          const response = await api.put('/user/info', { address: this.newAddress.trim() });
          this.userInfo.address = response.address;
          this.closeAddressModal();
          alert('地址修改成功！');
        } catch (error) {
          console.error('修改地址失败:', error);
          alert('修改地址失败，请稍后重试');
        }
      }
    },
    // 检查密码强度
    checkPasswordStrength() {
      const password = this.newPassword1;
      let level = '弱';
      let width = 33;
      let text = '密码强度：弱';

      if (password.length >= 8) {
        level = '中';
        width = 66;
        text = '密码强度：中';
      }

      if (password.length >= 12 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
        level = '强';
        width = 100;
        text = '密码强度：强';
      }

      this.passwordStrength = { level, width, text };
    },
    // 保存密码
    async savePassword() {
      try {
        const response = await api.put('/user/password', {
          oldPassword: this.oldPassword,
          newPassword: this.newPassword1
        });
        alert('密码修改成功！');
        this.closePasswordModal();
      } catch (error) {
        console.error('修改密码失败:', error);
        alert('修改密码失败，旧密码错误或新密码不符合要求');
      }
    },
    // 清空最近访问
    clearRecentVisits() {
      if (confirm('确定要清空最近访问记录吗？')) {
        this.recentVisits = [];
        localStorage.removeItem('recentVisits');
      }
    },
    // 跳转到书籍详情
    goToBook(bookId) {
      this.$router.push(`/book/${bookId}`);
    },
    // 加载最近访问记录
    loadRecentVisits() {
      const visits = localStorage.getItem('recentVisits');
      if (visits) {
        this.recentVisits = JSON.parse(visits);
      } else {
        // 初始化一些示例数据
        this.recentVisits = [
          { id: 1, title: 'Vue.js实战', author: '梁灏', cover: 'https://picsum.photos/seed/book1/100/150', visitTime: '2023-10-15 14:30' },
          { id: 2, title: 'JavaScript高级程序设计', author: 'Nicholas C. Zakas', cover: 'https://picsum.photos/seed/book2/100/150', visitTime: '2023-10-14 10:15' },
          { id: 3, title: 'React Native开发指南', author: '钟胜平', cover: 'https://picsum.photos/seed/book3/100/150', visitTime: '2023-10-13 16:45' }
        ];
        this.saveRecentVisits();
      }
    },
    // 保存最近访问记录
    saveRecentVisits() {
      localStorage.setItem('recentVisits', JSON.stringify(this.recentVisits));
    },
    // 关闭弹窗
    closeLevelModal() {
      this.showLevelModal = false;
    },
    closeNicknameModal() {
      this.showNicknameModal = false;
    },
    closeAddressModal() {
      this.showAddressModal = false;
    },
    closePasswordModal() {
      this.showPasswordModal = false;
    },
    closeConsumptionModal() {
      this.showConsumptionModal = false;
    },
    closeRecentVisitsModal() {
      this.showRecentVisitsModal = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.my-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-top: 40px;
}

/* 个人信息 */
.personal-info {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.avatar-wrapper {
  margin-right: 20px;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
}

.user-details {
  flex: 1;
}

.name-section {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.user-name {
  font-size: 24px;
  font-weight: bold;
  margin-right: 10px;
}

.edit-icon {
  font-size: 16px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.edit-icon:hover {
  opacity: 1;
}

.level-section {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.level-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  margin-right: 10px;
  background-color: rgba(255, 255, 255, 0.2);
}

.level-badge.白银会员 {
  background-color: rgba(192, 192, 192, 0.3);
}

.level-badge.黄金会员 {
  background-color: rgba(255, 215, 0, 0.3);
}

.level-badge.黑金会员 {
  background-color: rgba(0, 0, 0, 0.3);
}

.score-info {
  font-size: 14px;
  opacity: 0.9;
}

.address-section {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.address-icon {
  margin-right: 5px;
}

.address-text {
  flex: 1;
  margin-right: 10px;
}

/* 功能菜单 */
.function-menu {
  background-color: white;
  border-radius: 8px;
  margin: 0 15px 20px 15px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background-color: #f5f5f5;
}

.menu-icon {
  font-size: 20px;
  margin-right: 15px;
}

.menu-text {
  flex: 1;
  font-size: 16px;
  color: #333;
}

.menu-arrow {
  font-size: 16px;
  color: #999;
}

/* 最近访问 */
.recent-visits {
  margin: 0 15px 20px 15px;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 15px;
  padding-left: 5px;
  border-left: 2px solid #00c98c;
}

.clear-btn {
  font-size: 14px;
  color: #999;
  cursor: pointer;
}

.clear-btn:hover {
  color: #666;
}

.visit-list {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.visit-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.visit-item:last-child {
  border-bottom: none;
}

.visit-item:hover {
  background-color: #f5f5f5;
}

.book-cover {
  width: 80px;
  height: 120px;
  border-radius: 4px;
  margin-right: 15px;
  object-fit: cover;
}

.book-info {
  flex: 1;
}

.book-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 5px 0;
}

.book-author {
  font-size: 14px;
  color: #666;
  margin: 0 0 5px 0;
}

.visit-time {
  font-size: 12px;
  color: #999;
  margin: 0;
}

/* 弹窗 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h2 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.close-btn {
  font-size: 24px;
  color: #999;
  cursor: pointer;
  border: none;
  background: none;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #666;
}

.modal-body {
  padding: 15px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  padding: 15px;
  border-top: 1px solid #f0f0f0;
}

.cancel-btn {
  background-color: #fff;
  color: #333;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 4px;
  margin-right: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.cancel-btn:hover {
  background-color: #f5f5f5;
}

.confirm-btn {
  background-color: #00c98c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.confirm-btn:hover:not(:disabled) {
  background-color: #00b37a;
}

.confirm-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

/* 会员等级详情 */
.level-list {
  padding: 0 15px 15px 15px;
}

.level-item {
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 10px;
  padding: 15px;
  border-left: 4px solid #999;
}

.level-item.active {
  border-left-color: #00c98c;
  background-color: #f0f8f5;
}

.level-item.白银会员 {
  border-left-color: #c0c0c0;
}

.level-item.黄金会员 {
  border-left-color: #ffd700;
}

.level-item.黑金会员 {
  border-left-color: #000;
}

.level-header {
  display: flex;
  align-items: center;
  position: relative;
  margin-bottom: 10px;
}

.level-icon {
  font-size: 24px;
  margin-right: 15px;
}

.level-details h3 {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #333;
}

.level-details p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.current-tag {
  position: absolute;
  right: 0;
  top: 0;
  background-color: #00c98c;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
}

.level-benefits ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.level-benefits li {
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
}

.benefit-icon {
  color: #00c98c;
  margin-right: 8px;
  font-size: 14px;
}

/* 修改昵称 */
.nickname-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  margin-bottom: 15px;
}

.suggestions {
  margin-bottom: 15px;
}

.suggestions p {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #333;
}

.suggestion-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.suggestion-item {
  background-color: #f5f5f5;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.suggestion-item:hover {
  background-color: #e5e5e5;
}

.generate-btn {
  background-color: #00c98c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.generate-btn:hover {
  background-color: #00b37a;
}

/* 修改地址 */
.address-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  margin-bottom: 15px;
}

/* 修改密码 */
.password-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  margin-bottom: 15px;
}

.password-strength {
  margin-bottom: 15px;
}

.strength-bar {
  width: 100%;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 5px;
}

.strength-level {
  height: 100%;
  transition: width 0.3s ease;
}

.strength-level.弱 {
  background-color: #ff4d4f;
}

.strength-level.中 {
  background-color: #faad14;
}

.strength-level.强 {
  background-color: #52c41a;
}

.strength-text {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.password-match p {
  margin: 0;
  font-size: 14px;
}

.password-match .match {
  color: #52c41a;
}

.password-match .mismatch {
  color: #ff4d4f;
}

/* 消费记录 */
.consumption-summary {
  padding: 0 15px 15px 15px;
  border-bottom: 1px solid #f0f0f0;
}

.consumption-summary p {
  margin: 0 0 5px 0;
  font-size: 14px;
  color: #333;
}

.total-amount {
  font-size: 18px;
  font-weight: bold;
  color: #00c98c;
}

.total-score {
  font-size: 18px;
  font-weight: bold;
  color: #faad14;
}

.consumption-list {
  padding: 15px;
}

.consumption-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #f0f0f0;
}

.consumption-item:last-child {
  border-bottom: none;
}

.record-info h3 {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #333;
}

.record-info p {
  margin: 0;
  font-size: 14px;
  color: #999;
}

.record-amount {
  text-align: right;
}

.record-amount .amount {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #ff4d4f;
  margin-bottom: 5px;
}

.record-amount .score {
  display: block;
  font-size: 14px;
  color: #faad14;
}
</style>