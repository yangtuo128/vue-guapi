<template>
    <div class="search">
        <div class="sear">
            <input type="search" v-model="value"  @keyup.enter="getSearch" class="inputs" placeholder="请输入您要搜索的关键字">
            <span @click="getSearch" class="mui-icon mui-icon-search"></span>
        </div>
        <!-- 搜索历史 -->
        <div class="search-history" v-if="searchHistory.length > 0">
            <div class="history-header">
                <span>搜索历史</span>
                <span @click="clearHistory" class="clear-btn">清除历史</span>
            </div>
            <div class="history-list">
                <span @click="selectHistory(item)" class="history-item" v-for="(item, index) in searchHistory" :key="index">{{ item }}</span>
            </div>
        </div>
    </div>
</template>
<script>
import {bookSearch} from '../api/api.js'
export default {
    data () {
        return {
            value:'',
            searchHistory: []
        }
    },
    created(){
        // 从本地缓存加载搜索历史
        this.loadSearchHistory()
    },
    methods:{
        getSearch(){
            if (this.value.trim() === '') return
            // 添加到搜索历史
            this.addToSearchHistory(this.value)
            // 导航到搜索列表页
            this.$router.push({name:'search',params:{val:this.value}})
            this.$emit('setSearch',this.value)
            this.value=''        
        },
        selectHistory(item){
            // 选择历史记录
            this.value = item
            this.getSearch()
        },
        addToSearchHistory(keyword){
            // 去重
            const index = this.searchHistory.indexOf(keyword)
            if (index !== -1) {
                this.searchHistory.splice(index, 1)
            }
            // 添加到最前面
            this.searchHistory.unshift(keyword)
            // 最多保存10条历史记录
            if (this.searchHistory.length > 10) {
                this.searchHistory.pop()
            }
            // 保存到本地缓存
            localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory))
        },
        loadSearchHistory(){
            // 从本地缓存加载搜索历史
            const history = localStorage.getItem('searchHistory')
            if (history) {
                this.searchHistory = JSON.parse(history)
            }
        },
        clearHistory(){
            // 清除搜索历史
            this.searchHistory = []
            localStorage.removeItem('searchHistory')
        }
        
    }
}
</script>
<style lang="scss" scoped>
.search{
    .sear{
        position: relative;
      .inputs{
    margin-top: 5px;
    background-color: #fff;
    border: 1px solid #999;
          padding-top: 10px;
  }
.mui-icon-search{
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 100;
}
}
.search-history{
    background-color: #fff;
    margin-top: 10px;
    padding: 10px;
    .history-header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        span{
            font-size: 14px;
            color: #666;
        }
        .clear-btn{
            color: #999;
            cursor: pointer;
        }
    }
    .history-list{
        display: flex;
        flex-wrap: wrap;
        .history-item{
            padding: 5px 10px;
            background-color: #f5f5f5;
            border-radius: 15px;
            margin-right: 10px;
            margin-bottom: 10px;
            font-size: 14px;
            color: #666;
            cursor: pointer;
            &:hover{
                background-color: #e5e5e5;
            }
        }
    }
}
}
</style>
