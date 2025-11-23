<template>
  <div class="search-history-page">
    <header class="page-header">
      <span class="back-btn" @click="goBack">&lt;</span>
      <span class="page-title">搜索历史</span>
      <span class="clear-all-btn" @click="clearAllHistory" v-if="searchHistory.length > 0">清除全部</span>
    </header>
    
    <div class="history-content" v-if="searchHistory.length > 0">
      <div class="history-item" v-for="(item, index) in searchHistory" :key="index">
        <span class="history-text">{{ item }}</span>
        <span class="delete-btn" @click="deleteHistoryItem(item)">×</span>
      </div>
    </div>
    
    <div class="empty-state" v-else>
      <span class="empty-text">暂无搜索历史</span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchHistory: []
    }
  },
  
  created() {
    this.loadSearchHistory()
  },
  
  methods: {
    loadSearchHistory() {
      // 从本地缓存加载搜索历史
      const history = localStorage.getItem('searchHistory')
      if (history) {
        this.searchHistory = JSON.parse(history)
      }
    },
    
    deleteHistoryItem(keyword) {
      // 删除指定的搜索历史项
      const index = this.searchHistory.indexOf(keyword)
      if (index !== -1) {
        this.searchHistory.splice(index, 1)
        // 保存到本地缓存
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory))
      }
    },
    
    clearAllHistory() {
      // 清除所有搜索历史
      this.searchHistory = []
      localStorage.removeItem('searchHistory')
    },
    
    goBack() {
      // 返回上一页
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="scss" scoped>
.search-history-page {
  background-color: #f5f5f5;
  min-height: 100vh;
  
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    background-color: #fff;
    border-bottom: 1px solid #eee;
    
    .back-btn {
      font-size: 20px;
      color: #007aff;
      cursor: pointer;
    }
    
    .page-title {
      font-size: 16px;
      color: #333;
      font-weight: 500;
    }
    
    .clear-all-btn {
      font-size: 14px;
      color: #007aff;
      cursor: pointer;
    }
  }
  
  .history-content {
    padding: 15px;
    
    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      background-color: #fff;
      border-radius: 8px;
      margin-bottom: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      
      .history-text {
        font-size: 14px;
        color: #333;
      }
      
      .delete-btn {
        font-size: 18px;
        color: #999;
        cursor: pointer;
        
        &:hover {
          color: #333;
        }
      }
    }
  }
  
  .empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    
    .empty-text {
      font-size: 14px;
      color: #999;
    }
  }
}
</style>