<template>
  <div class="auth-layoutKKK">
    <div class="wave-backgroundKKK"></div>
    <router-view />
  </div>
</template>

<style lang="scss">
.auth-layout {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.wave-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, #00c853, #1de9b6);
  z-index: -1;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    top: -50%;
    left: -50%;
    background: rgba(255, 255, 255, 0.1);
    transform-origin: center;
    animation: wave 12s infinite linear;
    border-radius: 40%;
  }

  &::after {
    animation-delay: -3s;
    opacity: 0.5;
    background: rgba(255, 255, 255, 0.05);
  }
}

@keyframes wave {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>