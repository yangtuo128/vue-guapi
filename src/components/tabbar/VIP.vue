<template>
  <div class="vip-center">
    <!-- 顶部会员信息 -->
    <div class="vip-header">
      <div class="vip-avatar">
        <img src="https://picsum.photos/seed/vip-avatar/80/80" alt="会员头像">
      </div>
      <div class="vip-info">
        <h1 class="vip-name">尊贵的会员</h1>
        <div class="vip-level" :class="vipLevel.toLowerCase()">
          <span class="level-icon">{{ vipLevelIcon }}</span>
          <span class="level-name">{{ vipLevel }}</span>
        </div>
        <div class="vip-score">
          <span>当前积分：{{ currentScore }}</span>
          <span class="score-progress">
            <span class="progress-bar" :style="{ width: progressWidth + '%' }"></span>
          </span>
          <span>距离下一等级还差：{{ nextLevelScore - currentScore }}分</span>
        </div>
      </div>
    </div>

    <!-- 会员等级说明 -->
    <div class="level-explanation">
      <h2 class="section-title">会员等级说明</h2>
      <div class="level-list">
        <div 
          v-for="level in levels" 
          :key="level.name"
          :class="['level-item', { active: level.name === vipLevel }]"
        >
          <div class="level-header">
            <span class="level-icon">{{ level.icon }}</span>
            <div class="level-details">
              <h3>{{ level.name }}</h3>
              <p>所需积分：{{ level.minScore }}分</p>
            </div>
            <span v-if="level.name === vipLevel" class="current-level">当前等级</span>
          </div>
          <div class="level-benefits">
            <h4>等级福利：</h4>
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

    <!-- 领取福利按钮 -->
    <div class="benefit领取">
      <h2 class="section-title">本月可领取福利</h2>
      <div class="benefit-item" :class="vipLevel.toLowerCase()">
        <div class="benefit-info">
          <h3>{{ currentBenefit.name }}</h3>
          <p>{{ currentBenefit.description }}</p>
        </div>
        <button 
          class="claim-btn" 
          :class="{ claimed: isBenefitClaimed }"
          @click="claimBenefit"
          :disabled="isBenefitClaimed"
        >
          {{ isBenefitClaimed ? '已领取' : '立即领取' }}
        </button>
      </div>
    </div>

    <!-- 消费记录 -->
    <div class="consumption-record">
      <h2 class="section-title">最近消费记录</h2>
      <div class="record-list">
        <div 
          v-for="record in consumptionRecords" 
          :key="record.id"
          class="record-item"
        >
          <div class="record-info">
            <h3>{{ record.title }}</h3>
            <p>{{ record.date }}</p>
          </div>
          <div class="record-amount">
            <span class="amount">+{{ record.score }}分</span>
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
      currentScore: 850, // 当前消费积分
      isBenefitClaimed: false, // 本月福利是否已领取
      consumptionRecords: [
        { id: 1, title: '购买图书《Vue.js实战》', date: '2023-10-15', score: 50 },
        { id: 2, title: '购买图书《JavaScript高级程序设计》', date: '2023-10-10', score: 80 },
        { id: 3, title: '购买图书《React Native开发指南》', date: '2023-09-25', score: 70 },
        { id: 4, title: '购买图书《Node.js实战》', date: '2023-09-18', score: 60 },
        { id: 5, title: '购买图书《Python编程：从入门到实践》', date: '2023-09-10', score: 55 }
      ]
    };
  },
  computed: {
    // 计算当前会员等级
    vipLevel() {
      if (this.currentScore >= 10000) {
        return '黑金会员';
      } else if (this.currentScore >= 1000) {
        return '黄金会员';
      } else if (this.currentScore >= 500) {
        return '白银会员';
      } else {
        return '普通会员';
      }
    },
    // 会员等级图标
    vipLevelIcon() {
      switch (this.vipLevel) {
        case '黑金会员':
          return '💎';
        case '黄金会员':
          return '⭐';
        case '白银会员':
          return '🥈';
        default:
          return '👤';
      }
    },
    // 下一等级所需积分
    nextLevelScore() {
      if (this.currentScore < 500) {
        return 500;
      } else if (this.currentScore < 1000) {
        return 1000;
      } else if (this.currentScore < 10000) {
        return 10000;
      } else {
        return this.currentScore;
      }
    },
    // 积分进度条宽度
    progressWidth() {
      if (this.currentScore >= 10000) {
        return 100;
      } else if (this.currentScore >= 1000) {
        return ((this.currentScore - 1000) / (10000 - 1000)) * 100;
      } else if (this.currentScore >= 500) {
        return ((this.currentScore - 500) / (1000 - 500)) * 100;
      } else {
        return (this.currentScore / 500) * 100;
      }
    },
    // 会员等级配置
    levels() {
      return [
        {
          name: '普通会员',
          minScore: 0,
          icon: '👤',
          benefits: [
            '享受正常购物权益',
            '参与普通活动'
          ]
        },
        {
          name: '白银会员',
          minScore: 500,
          icon: '🥈',
          benefits: [
            '每月领取50元代金券',
            '享受9.5折优惠',
            '优先参与活动'
          ]
        },
        {
          name: '黄金会员',
          minScore: 1000,
          icon: '⭐',
          benefits: [
            '每月领取100元代金券',
            '享受9折优惠',
            '专属客服服务',
            '生日礼品'
          ]
        },
        {
          name: '黑金会员',
          minScore: 10000,
          icon: '💎',
          benefits: [
            '免费入住任意酒店一次/年',
            '每月领取200元代金券',
            '享受8.5折优惠',
            '专属客户经理',
            '高端活动邀请',
            '定制礼品'
          ]
        }
      ];
    },
    // 当前等级福利
    currentBenefit() {
      const currentLevel = this.levels.find(level => level.name === this.vipLevel);
      if (currentLevel) {
        switch (currentLevel.name) {
          case '白银会员':
            return {
              name: '50元代金券',
              description: '满100元可用，有效期30天'
            };
          case '黄金会员':
            return {
              name: '100元代金券',
              description: '满200元可用，有效期30天'
            };
          case '黑金会员':
            return {
              name: '免费酒店入住',
              description: '全年可免费入住任意合作酒店一次'
            };
          default:
            return {
              name: '暂无福利',
              description: '升级到更高等级即可享受专属福利'
            };
        }
      }
      return {
        name: '暂无福利',
        description: '升级到更高等级即可享受专属福利'
      };
    }
  },
  methods: {
    // 领取福利
    claimBenefit() {
      if (this.isBenefitClaimed) {
        return;
      }
      // 模拟领取福利
      this.isBenefitClaimed = true;
      alert(`恭喜您成功领取${this.currentBenefit.name}！`);
    }
  }
};
</script>

<style lang="scss" scoped>
.vip-center {
  padding-top: 30px; // 为顶部导航留出空间
  min-height: 100vh;
  background-color: #f5f5f5;
}

.vip-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.vip-avatar {
  margin-right: 20px;
  
  img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 3px solid rgba(255, 255, 255, 0.3);
  }
}

.vip-info {
  flex: 1;
}

.vip-name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 10px;
}

.vip-level {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 10px;
  
  &.普通会员 {
    background-color: rgba(255, 255, 255, 0.2);
  }
  
  &.白银会员 {
    background-color: rgba(192, 192, 192, 0.3);
  }
  
  &.黄金会员 {
    background-color: rgba(255, 215, 0, 0.3);
  }
  
  &.黑金会员 {
    background-color: rgba(0, 0, 0, 0.3);
  }
}

.level-icon {
  margin-right: 6px;
  font-size: 16px;
}

.vip-score {
  font-size: 12px;
  
  span {
    display: block;
    margin-bottom: 5px;
  }
}

.score-progress {
  display: block;
  width: 100%;
  height: 6px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  overflow: hidden;
  margin: 10px 0;
}

.progress-bar {
  display: block;
  height: 100%;
  background-color: white;
  transition: width 0.3s ease;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 20px 15px 10px 15px;
  padding-left: 5px;
  border-left: 2px solid #00c98c;
}

.level-list {
  padding: 0 15px;
}

.level-item {
  background-color: white;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  
  &.active {
    border: 2px solid #00c98c;
  }
  
  &.普通会员 {
    border-left: 4px solid #999;
  }
  
  &.白银会员 {
    border-left: 4px solid #c0c0c0;
  }
  
  &.黄金会员 {
    border-left: 4px solid #ffd700;
  }
  
  &.黑金会员 {
    border-left: 4px solid #000;
  }
}

.level-header {
  display: flex;
  align-items: center;
  padding: 15px;
  position: relative;
}

.level-header .level-icon {
  font-size: 24px;
  margin-right: 15px;
}

.level-details h3 {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 5px 0;
}

.level-details p {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.current-level {
  position: absolute;
  right: 15px;
  top: 15px;
  background-color: #00c98c;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
}

.level-benefits {
  padding: 0 15px 15px 15px;
  border-top: 1px solid #f0f0f0;
  
  h4 {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin: 0 0 10px 0;
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li {
    font-size: 13px;
    color: #666;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    
    .benefit-icon {
      color: #00c98c;
      margin-right: 8px;
      font-size: 14px;
    }
  }
}

.benefit领取 {
  padding: 0 15px;
}

.benefit-item {
  background-color: white;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  
  &.普通会员 {
    border-left: 4px solid #999;
  }
  
  &.白银会员 {
    border-left: 4px solid #c0c0c0;
  }
  
  &.黄金会员 {
    border-left: 4px solid #ffd700;
  }
  
  &.黑金会员 {
    border-left: 4px solid #000;
  }
}

.benefit-info h3 {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 5px 0;
}

.benefit-info p {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.claim-btn {
  background-color: #00c98c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover:not(:disabled) {
    background-color: #00b37a;
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
  
  &.claimed {
    background-color: #999;
  }
}

.consumption-record {
  padding: 0 15px 20px 15px;
}

.record-list {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.record-info h3 {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0 0 5px 0;
}

.record-info p {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.record-amount .amount {
  font-size: 14px;
  font-weight: 500;
  color: #00c98c;
}
</style>