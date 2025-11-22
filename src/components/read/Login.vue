<template>
  <div class="login">
    <div class="login-container">
      <h1 class="login-title">登录</h1>
      <div class="login-form">
        <div class="form-group">
          <label for="username">用户名</label>
          <input 
            type="text" 
            id="username" 
            v-model="username" 
            placeholder="请输入用户名"
            class="form-control"
          >
        </div>
        <div class="form-group">
          <label for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            placeholder="请输入密码"
            class="form-control"
          >
        </div>
        <button 
          @click="login" 
          class="login-btn"
          :disabled="loading"
        >
          {{ loading ? '登录中...' : '登录' }}
        </button>
        <div v-if="error" class="error-message">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      loading: false,
      error: ''
    };
  },
  methods: {
    login() {
      this.error = '';
      if (!this.username || !this.password) {
        this.error = '请输入用户名和密码';
        return;
      }
      
      this.loading = true;
      
      // 模拟登录请求
      setTimeout(() => {
        // 内部账号验证
        if (this.username === 'admin' && this.password === '123456') {
          const userInfo = {
            username: this.username,
            role: 'admin'
          };
          
          // 保存用户信息和登录状态到Vuex
          this.$store.commit('SET_USER', userInfo);
          this.$store.commit('SET_LOGIN_STATUS', true);
          
          // 跳转到首页
          this.$router.push('/home');
          
          // 提示登录成功
          this.$toast.success('登录成功');
        } else {
          this.error = '用户名或密码错误';
        }
        
        this.loading = false;
      }, 1000);
    }
  }
};
</script>

<style lang="scss" scoped>
.login {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 400px;
}

.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
}

.login-form {
  width: 100%;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-control {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
  
  &:focus {
    outline: none;
    border-color: #00c98c;
  }
}

.login-btn {
  width: 100%;
  padding: 12px;
  background-color: #00c98c;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover:not(:disabled) {
    background-color: #00b87f;
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
}

.error-message {
  margin-top: 15px;
  color: #ff4d4f;
  text-align: center;
  font-size: 14px;
}
</style>