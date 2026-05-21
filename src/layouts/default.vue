<template>
  <div class="layout">
    <header class="ds-header layout-header">
      <div class="header-left">
        <NuxtLink to="/" class="ds-header__logo">learn<span>.</span>afterday</NuxtLink>
        <nav class="ds-header__nav header-nav-pc">
          <NuxtLink to="/exam" :class="{ 'is-active': isActive('/exam') }">試験</NuxtLink>
          <NuxtLink to="/coding" :class="{ 'is-active': isActive('/coding') }">コーディング</NuxtLink>
        </nav>
      </div>
      <div class="header-right">
        <button
          class="ds-btn ds-btn--ghost ds-btn--sm header-menu-btn"
          aria-label="メニューを開く"
          @click="menuOpen = !menuOpen"
        >
          <span class="hamburger" :class="{ open: menuOpen }">
            <span /><span /><span />
          </span>
        </button>
      </div>
    </header>

    <!-- SP nav drawer -->
    <div v-if="menuOpen" class="sp-nav-overlay" @click="menuOpen = false" />
    <nav v-if="menuOpen" class="sp-nav">
      <NuxtLink to="/exam" class="sp-nav-link" @click="menuOpen = false">試験</NuxtLink>
      <NuxtLink to="/coding" class="sp-nav-link" @click="menuOpen = false">コーディング</NuxtLink>
    </nav>

    <main class="layout-main">
      <slot />
    </main>

    <footer class="ds-footer">
      <div>© 2026 learn.afterday.work</div>
      <div class="footer-links">
        <a href="#" class="ds-muted">利用規約</a>
        <a href="#" class="ds-muted">プライバシー</a>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)

watch(() => route.path, () => { menuOpen.value = false })

function isActive(path: string) {
  return route.path.startsWith(path)
}
</script>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout-main { flex: 1; }

/* Header */
.layout-header { position: sticky; top: 0; z-index: 50; }
.header-left { display: flex; align-items: center; gap: var(--space-6); }
.header-right { display: flex; align-items: center; gap: var(--space-3); }
.header-nav-pc { display: none; }

/* Hamburger */
.header-menu-btn { display: flex; align-items: center; justify-content: center; width: 36px; padding: 0; }
.hamburger { display: inline-flex; flex-direction: column; gap: 4px; width: 18px; }
.hamburger span { display: block; height: 1.5px; background: currentColor; border-radius: 1px; transition: transform .2s, opacity .2s; }

/* SP nav */
.sp-nav-overlay { position: fixed; inset: 0; z-index: 40; background: rgba(28,27,23,0.3); }
.sp-nav {
  position: fixed; top: 56px; left: 0; right: 0; z-index: 45;
  background: var(--color-bg-surface); border-bottom: 1px solid var(--color-border);
  padding: var(--space-3) var(--space-5);
  display: flex; flex-direction: column; gap: 2px;
}
.sp-nav-link {
  display: block; padding: var(--space-3) var(--space-4);
  font-size: var(--text-base); font-weight: var(--weight-medium);
  color: var(--color-text); border-radius: var(--radius-md);
  transition: background .12s;
}
.sp-nav-link:hover { background: var(--color-bg-surface2); text-decoration: none; }
.sp-nav-link.router-link-active { color: var(--color-accent); background: var(--color-accent-light); }

/* Footer links */
.footer-links { display: flex; gap: var(--space-5); }

/* PC */
@media (min-width: 768px) {
  .layout-header { height: 64px; }
  .header-nav-pc { display: flex; }
  .header-menu-btn { display: none; }
}
</style>
