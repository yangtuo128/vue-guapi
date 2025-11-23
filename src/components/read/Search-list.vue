<template>
  <div class="search-list">
    <section class="searchs"><search @setsearch="show"></search></section>
    <section ref="load" :style="{ height: boxHeight }" class="boxs">
      <mt-loadmore
        :bottom-method="loadBottom"
        :bottom-all-loaded="allLoaded"
        :auto-fill="false"
        ref="loadmore"
      >
        <moreBook :bookList.sync="search"></moreBook>
      </mt-loadmore>
    </section>
    <!-- 底部列表管理 -->
    <div class="bottom-list-manager" v-if="search.length > 0">
      <div class="manager-header">
        <span>搜索结果管理</span>
        <span @click="selectAll" class="select-all-btn">{{ isSelectAll ? '取消全选' : '全选' }}</span>
      </div>
      <div class="manager-actions">
        <button @click="addSelectedToBookrack" class="action-btn add-btn">加入书架</button>
        <button @click="deleteSelected" class="action-btn delete-btn">删除</button>
      </div>
    </div>
  </div>
</template>
<script>
import { bookAPI } from "../api/api.js";
import search from "../sub/search";
import moreBook from "../sub/moreBook";
export default {
  data() {
    return {
      value: this.$route.params.val,
      search: [],
      count: 1,
      allLoaded: false,
      boxHeight: "",
      isSelectAll: false,
      selectedBooks: []
    };
  },
  props: ["appref"],
  mounted() {
    // 获取当前列表的自适应高度
    const headerheight = this.appref.header.$el.offsetHeight;
    const tabbarHeight = this.appref.tabbar.$el.offsetHeight;
    this.boxHeight =
      document.documentElement.clientHeight - tabbarHeight + "px";
    console.log(this.boxHeight);
  },
  created() {
    this.getSearch();
    console.log(this.value);
  },
  watch: {
    $route: function () {
      bookAPI.bookSearch(this.value).then((res) => {
        this.search = res.data.books.slice(0, 15);
        console.log(this.search);
        //点击后重置滚动距离
        this.$refs.load.scrollTop = 0;
      });
    },
  },
  components: { search, moreBook },
  methods: {
    getSearch() {
      bookAPI.bookSearch(this.value).then((res) => {
        res.data.keywords.map((item) => {
          item._id = item.id;
          item.selected = false;
        });
        this.search = res.data.keywords.slice(0, 15);
        //点击后重置滚动距离
        this.$refs.load.scrollTop = 0;
      });
    },
    show(data) {
      this.value = data;
    },
    // 下拉加载
    loadBottom() {
      this.allLoaded = true;
      bookAPI.bookSearch(this.value).then((res) => {
        if (this.search.length === res.data.books.length) {
          this.allLoaded = false;
        }
        const newBooks = res.data.books.slice(0, this.count * 15 + 15);
        newBooks.map((item) => {
          item._id = item.id;
          item.selected = false;
        });
        this.search = newBooks;
        this.count++;
        this.allLoaded = false;
      });
    },
    // 全选/取消全选
    selectAll() {
      this.isSelectAll = !this.isSelectAll;
      this.search.forEach(book => {
        book.selected = this.isSelectAll;
      });
      this.updateSelectedBooks();
    },
    // 更新选中的书籍
    updateSelectedBooks() {
      this.selectedBooks = this.search.filter(book => book.selected);
    },
    // 加入书架
    addSelectedToBookrack() {
      if (this.selectedBooks.length === 0) {
        this.$toast('请先选择要加入书架的书籍');
        return;
      }
      // 从本地缓存获取书架数据
      let bookrack = JSON.parse(localStorage.getItem('bookrack')) || [];
      // 去重
      this.selectedBooks.forEach(book => {
        const index = bookrack.findIndex(item => item._id === book._id);
        if (index === -1) {
          bookrack.push(book);
        }
      });
      // 保存到本地缓存
      localStorage.setItem('bookrack', JSON.stringify(bookrack));
      this.$toast('已加入书架');
      // 取消选择
      this.isSelectAll = false;
      this.search.forEach(book => {
        book.selected = false;
      });
      this.updateSelectedBooks();
    },
    // 删除选中的书籍
    deleteSelected() {
      if (this.selectedBooks.length === 0) {
        this.$toast('请先选择要删除的书籍');
        return;
      }
      // 删除选中的书籍
      this.search = this.search.filter(book => !book.selected);
      // 取消选择
      this.isSelectAll = false;
      this.updateSelectedBooks();
      this.$toast('已删除');
    }
  },
};
</script>
<style lang="scss" scoped>
.search-list {
  position: relative;
}
.searchs {
  position: fixed;
  width: 100%;
  top: 25px;
  z-index: 100;
}
.boxs {
  margin-top: 60px;
  overflow-y: scroll;
}
.bottom-list-manager {
  position: fixed;
  bottom: 50px; /* 留出tabbar的高度 */
  left: 0;
  width: 100%;
  background-color: #fff;
  border-top: 1px solid #eee;
  padding: 10px;
  box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1);
  z-index: 100;
  .manager-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    span {
      font-size: 14px;
      color: #666;
    }
    .select-all-btn {
      color: #007aff;
      cursor: pointer;
    }
  }
  .manager-actions {
    display: flex;
    justify-content: space-between;
    .action-btn {
      flex: 1;
      padding: 8px;
      border: none;
      border-radius: 4px;
      font-size: 14px;
      color: #fff;
      cursor: pointer;
      margin: 0 5px;
    }
    .add-btn {
      background-color: #007aff;
    }
    .delete-btn {
      background-color: #ff3b30;
    }
  }
}
</style>
