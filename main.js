document.addEventListener('DOMContentLoaded', () => {
    const selector = document.getElementById('feature-selector');
    const container = document.getElementById('content-container');
    const lastSelectedFeature = localStorage.getItem('selectedFeature') || 'dinner_roulette';
    selector.value = lastSelectedFeature;

    async function registerServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        try {
            const registration = await navigator.serviceWorker.register('./sw.js');
            window.__appServiceWorkerRegistration = registration;
            console.log('Service Worker registered:', registration.scope);
        } catch (error) {
            console.error('Service Worker registration failed:', error);
        }
    }

    async function loadFeature(featureName) {
        try {
            const response = await fetch(`features/${featureName}.html`);
            if (!response.ok) throw new Error('ファイルの読み込みに失敗しました');

            const html = await response.text();
            container.innerHTML = html;

            const scripts = container.querySelectorAll('script');
            scripts.forEach(oldScript => {
                const newScript = document.createElement('script');
                Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                newScript.textContent = oldScript.textContent;
                oldScript.parentNode.replaceChild(newScript, oldScript);
            });

            localStorage.setItem('selectedFeature', featureName);
        } catch (error) {
            console.error(error);
            container.innerHTML = '<div class="app-container"><p>エラーが発生しました。ローカルサーバー環境で実行しているか確認してください。</p></div>';
        }
    }

    loadFeature(lastSelectedFeature);
    selector.addEventListener('change', (event) => loadFeature(event.target.value));
    registerServiceWorker();
});
