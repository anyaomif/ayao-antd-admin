<script setup lang="ts">
import { GithubOutlined } from '@ant-design/icons-vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <div class="login-footer">
    <div class="links">
      <a href="https://github.com/anyaomif" target="_blank" rel="noopener noreferrer">
        <GithubOutlined />
      </a>
    </div>
    <div class="copyright">
      Copyright © {{ currentYear }} AyaoAdmin
    </div>
  </div>
</template>

<style scoped lang="less">
.login-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px 50px;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);

  .links {
    margin-bottom: 8px;
    
    a {
      color: rgba(0, 0, 0, 0.45);
      font-size: 20px;
      transition: all 0.3s;
      
      &:hover {
        color: #1890ff;
      }
    }
  }

  .copyright {
    font-size: 14px;
  }
}
</style>
